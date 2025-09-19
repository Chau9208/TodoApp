import React, { useState } from "react";
import { SafeAreaView, TextInput, TouchableOpacity, Text, View } from "react-native";
import { useTodoStore } from "./hooks/useTodoStore";
import { useColorScheme } from "nativewind";

export default function App() {
  const [text, setText] = useState("");
  const { todos, addTodo, removeTodo } = useTodoStore();
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white dark:bg-gray-900">
      <Text className="text-2xl font-bold text-black dark:text-white mb-4">
        Todo App
      </Text>

      {/* Input */}
      <View className="flex-row mb-4">
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="New todo..."
          className="border border-gray-400 rounded px-3 py-2 w-48 text-black dark:text-white dark:border-gray-600"
        />
        <TouchableOpacity
          className="justify-center bg-blue-500 px-3 ml-2 rounded"
          onPress={() => {
            if (text.trim()) {
              addTodo(text);
              setText("");
            }
          }}
        >
          <Text className="text-white">Add</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      {todos.map((todo) => (
        <TouchableOpacity
          key={todo.id}
          onPress={() => removeTodo(todo.id)}
          className="p-2 mb-2 bg-gray-200 dark:bg-gray-700 rounded"
        >
          <Text className="text-black dark:text-white">{todo.text}</Text>
        </TouchableOpacity>
      ))}

      {/* Theme switch */}
      <TouchableOpacity
        className="mt-6 px-4 py-2 bg-purple-500 rounded"
        onPress={toggleColorScheme}
      >
        <Text className="text-white">
          Toggle to {colorScheme === "dark" ? "Light" : "Dark"} Mode
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
