import {
  createTodo,
  deleteTodo,
  getTodos,
  toggleTodo,
} from "@/actions/todo-actions";
import { useTodoStore } from "@/store/todo-store";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const todoKeys = {
  all: ["todo"],
  lists: () => [...todoKeys.all, "lists"],
};

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  const addTodo = useTodoStore((state) => state.addTodo);

  return useMutation({
    mutationFn: (data) => createTodo(data),
    onSuccess: (result) => {
      if (result.success) {
        // addTodo(result.data);
        console.log(result);

        queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      }
    },
  });
};

export const useTodos = () => {
  const setTodos = useTodoStore((state) => state.setTodos);

  return useQuery({
    queryKey: todoKeys.lists(),
    queryFn: async () => {
      const result = await getTodos();

      if (result.success) {
        setTodos(result.data);

        return result.data;
      }

      throw new Error(result.error);
    },
  });
};

export const useToggleTodo = () => {
  const queryClient = useQueryClient();

  const updateTodoInStore = useTodoStore((state) => state.updateTodo);

  return useMutation({
    mutationFn: (id) => toggleTodo(id),
    onSuccess: (result, id) => {
      if (result.success) {
        updateTodoInStore(id, { completed: result.data.completed });

        queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      }
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();
  const removeTodo = useTodoStore((state) => state.removeTodo);

  return useMutation({
    mutationFn: (id) => deleteTodo(id),
    onSuccess: (result, id) => {
      if (result.success) {
        removeTodo(id);

        queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      }
    },
  });
};
