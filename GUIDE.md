# first-rn-app: Developer Guide

A quick-start guide for junior developers. This app is a task manager with a native module demo, built with Expo and React Native.

---

## 1. What This App Does

- Create, edit, and delete tasks
- Mark tasks complete / incomplete
- Swipe a task row left to delete it
- Tap a task to see its detail screen with timestamps
- A second tab shows a native UI component (iOS renders the Swift logo, Android renders the Kotlin logo)

---

## 2. Tech Stack at a Glance

| What | Tool |
|------|------|
| Framework | React Native via **Expo** |
| Navigation | **React Navigation** (native-stack + bottom-tabs) |
| State | React **Context API** |
| Persistence | **AsyncStorage** (key-value store on device) |
| Gestures | **react-native-gesture-handler** (swipe-to-delete) |
| Native modules | Custom **Expo native module** (Swift / Kotlin) |
| Language | **TypeScript** (strict mode) |

---

## 3. File Structure

```
first-rn-app/
├── index.ts              ← entry point (registers App with Expo)
├── App.tsx               ← root: navigation tree + context provider
├── TasksContext.tsx       ← all task state and AsyncStorage logic
├── types.ts              ← Task type + navigation param types
├── screens/
│   ├── HomeScreen.tsx    ← task list, input, swipe-to-delete
│   ├── DetailsScreen.tsx ← task detail / edit view
│   └── OtherScreen.tsx   ← native module demo (BannerView)
└── modules/
    └── my-module/        ← custom native module
        ├── src/          ← TypeScript bridge (BannerView.tsx)
        ├── ios/          ← Swift implementation
        └── android/      ← Kotlin implementation
```

---

## 4. Entry Point: `index.ts` and `App.tsx`

**`index.ts`** is one line:
```ts
registerRootComponent(App)
```
Expo needs this to mount your app inside its managed runtime. Think of it as the `ReactDOM.createRoot()` equivalent for React Native.

**`App.tsx`** sets up three things in the right order:

```tsx
<GestureHandlerRootView>   // 1. enables swipe gestures anywhere
  <TasksProvider>           // 2. injects shared task state
    <NavigationContainer>   // 3. navigation tree lives here
      <Tab.Navigator>
        <Tab.Screen "Tasks"> → HomeScreen + DetailsScreen (stack)
        <Tab.Screen "Other"> → OtherScreen
      </Tab.Navigator>
    </NavigationContainer>
  </TasksProvider>
</GestureHandlerRootView>
```

**Why this nesting order matters:**
- `GestureHandlerRootView` must be the outermost wrapper — gesture-handler breaks without it.
- `NavigationContainer` must wrap all `Screen` and `Navigator` components.
- The context provider (`TasksProvider`) must wrap everything that reads task data.

---

## 5. Navigation: Two Navigators Nested

React Navigation lets you compose navigators. This app uses two:

```
Bottom Tab Navigator
├── "Tasks" tab
│   └── Native Stack Navigator
│       ├── "Home"    → HomeScreen.tsx
│       └── "Details" → DetailsScreen.tsx
└── "Other" tab
    └── OtherScreen.tsx
```

**Navigating between screens** is done by calling `navigation.navigate()`:
```tsx
// In HomeScreen — navigate to DetailsScreen with a task id
navigation.navigate('Details', { taskId: task.id })
```

**Reading route params** in the destination screen:
```tsx
// In DetailsScreen
const { taskId } = route.params
```

**TypeScript safety** — `types.ts` defines what params each screen accepts:
```ts
type RootStackParamList = {
  Home: undefined          // no params
  Details: { taskId: string }
}
```

---

## 6. State Management: Context API

React's built-in Context API lets you share state across the whole component tree without passing props manually at every level.

**`TasksContext.tsx` exports:**
- `TasksProvider` — wraps the app, owns the state
- `useTasks()` — hook any component uses to read and modify tasks

**The state shape (`Task` type from `types.ts`):**
```ts
type Task = {
  id: string           // generated from Date.now()
  title: string
  completed: boolean
  createdAt: string    // ISO date string
  editedAt: string | null
  completedAt: string | null
}
```

**Using the context in a screen:**
```tsx
const { tasks, addTask, deleteTask, toggleComplete } = useTasks()
```

**Persistence with AsyncStorage:**
- On mount: loads saved tasks from `@tasks` key
- On every state change: saves the updated array back

AsyncStorage is like `localStorage` in a browser, but it's async (returns a Promise):
```ts
await AsyncStorage.setItem('@tasks', JSON.stringify(tasks))
const raw = await AsyncStorage.getItem('@tasks')
const tasks = raw ? JSON.parse(raw) : []
```

---

## 7. HomeScreen: FlatList, Swipeable, KeyboardAvoidingView

**`FlatList`** is the React Native way to render long scrollable lists efficiently (only renders visible items):
```tsx
<FlatList
  data={tasks}
  keyExtractor={item => item.id}
  renderItem={({ item }) => <TaskRow task={item} />}
/>
```

**`Swipeable`** (from gesture-handler) wraps each row to add a swipe-reveal delete button. You provide a `renderRightActions` prop that returns the red "Delete" button:
```tsx
<Swipeable renderRightActions={() => <DeleteButton />}>
  <TaskRow />
</Swipeable>
```

**`KeyboardAvoidingView`** prevents the on-screen keyboard from covering the text input at the bottom. On iOS use `behavior="padding"`, on Android it's handled differently.

---

## 8. DetailsScreen: Editing and Timestamps

When a user taps a task, they see DetailsScreen. Key behaviors:

- The task title is an editable `TextInput` — changes are saved `onBlur` (when the user taps away), not on every keystroke
- "Mark Complete" calls `toggleComplete(task.id)` which updates the `completedAt` timestamp in context
- If the task is deleted while you're on this screen, the component renders a "not found" fallback

**Finding the task by id:**
```tsx
const task = tasks.find(t => t.id === taskId)
if (!task) return <NotFoundView />
```

---

## 9. Native Modules: `modules/my-module`

A **native module** lets you write Swift (iOS) or Kotlin (Android) code and call it from JavaScript/TypeScript.

**How the pieces connect:**

```
BannerView.tsx (TypeScript)
  └── requireNativeViewManager('Banner')
        ├── iOS  → BannerView.swift  (draws Swift bird logo)
        └── Android → BannerView.kt (draws Kotlin K logo)
```

**TypeScript bridge** (`src/BannerView.tsx`):
```tsx
const NativeBannerView = requireNativeViewManager('Banner')
export default function BannerView(props: ViewProps) {
  return <NativeBannerView {...props} />
}
```

**Expo Modules API** (`MyModule.swift` / `MyModule.kt`) registers the view under the name `'Banner'`.

**Autolinking**: Expo automatically discovers and links native modules if:
1. The module has a `package.json` in `modules/my-module/`
2. It is listed in root `package.json` as `"my-module": "file:./modules/my-module"`
3. The `.podspec` file is inside `ios/` and named correctly (iOS only)
4. The iOS deployment target in the podspec matches the Podfile

See `CHALLENGES.md` for the exact debugging steps that were needed to get autolinking working.

---

## 10. Key React Native Concepts to Know

| Concept | React Native | Web equivalent |
|---------|-------------|----------------|
| Container | `<View>` | `<div>` |
| Text | `<Text>` | `<p>`, `<span>` |
| Input | `<TextInput>` | `<input>` |
| Scrollable list | `<FlatList>` | `<ul>` with virtualization |
| Styling | `StyleSheet.create({})` | CSS modules / inline styles |
| Tap handler | `<Pressable>` / `<TouchableOpacity>` | `onClick` |
| Safe area | `useSafeAreaInsets()` | `env(safe-area-inset-*)` |
| Storage | `AsyncStorage` | `localStorage` |
| Platform check | `Platform.OS === 'ios'` | browser UA |

---

## 11. Running the App

```bash
# Start Expo dev server
npx expo start

# Run on iOS simulator (builds native code)
npx expo run:ios

# Run on Android emulator
npx expo run:android
```

After changing native module code (Swift/Kotlin), you must re-run `expo run:ios` / `expo run:android` — a JS reload is not enough.
