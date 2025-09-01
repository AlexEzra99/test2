<template>
  <v-app>
    <!-- Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      temporary
    >
      <v-list-item
        prepend-avatar="https://randomuser.me/api/portraits/lego/2.jpg"
        nav
      >
        <template v-slot:append>
          <v-btn
            variant="text"
            icon="mdi-chevron-left"
            @click.stop="drawer = !drawer"
          ></v-btn>
        </template>
      </v-list-item>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item
          prepend-icon="mdi-home"
          title="Home"
          value="home"
          @click="$router.push('/')"
        ></v-list-item>
      </v-list>

      <template v-slot:append>
        <div class="pa-2">
          <v-btn
            block
            color="error"
            variant="outlined"
            prepend-icon="mdi-logout"
            @click="handleLogout"
          >
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- App Bar -->
    <v-app-bar elevation="5">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      
      <v-app-bar-title class="text-h5 font-weight-bold text-primary">
        📝 TodoApp
      </v-app-bar-title>
      
      <v-spacer></v-spacer>
      
      <div class="d-flex align-center pr-4">
        <v-icon class="mr-2">mdi-account</v-icon>
        <span class="text-body-1">{{ authStore.user }}</span>
      </div>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <v-container>
        <v-row>
          <v-col cols="12">
            <!-- Header -->
            <div class="d-flex justify-space-between align-center mb-6">
              <div>
                <h1 class="text-h4 font-weight-bold mb-2">My Tasks</h1>
                <p class="text-body-1 text-medium-emphasis">
                  Manage your tasks and stay organized
                </p>
              </div>
              
              <v-btn
                color="primary"
                variant="elevated"
                prepend-icon="mdi-plus"
                @click="showCreateForm = !showCreateForm"
              >
                {{ showCreateForm ? 'Cancel' : 'Add Task' }}
              </v-btn>
            </div>

            <!-- Create Todo Form -->
            <v-expand-transition>
              <v-card v-if="showCreateForm" class="mb-6" elevation="2">
                <v-card-text class="pa-6">
                  <v-form @submit.prevent="handleCreateTodo" ref="createForm">
                    <v-row>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="newTodo.name"
                          label="Task Name"
                          variant="outlined"
                          :rules="nameRules"
                          required
                        />
                      </v-col>
                      
                      <v-col cols="12" md="6">
                        <v-textarea
                          v-model="newTodo.notes"
                          label="Notes (Optional)"
                          variant="outlined"
                          rows="1"
                          auto-grow
                        />
                      </v-col>
                    </v-row>
                    
                    <div class="d-flex justify-end">
                      <v-btn
                        type="submit"
                        color="primary"
                        variant="elevated"
                        :loading="createLoading"
                        :disabled="createLoading"
                      >
                        Create Task
                      </v-btn>
                    </div>
                  </v-form>
                </v-card-text>
              </v-card>
            </v-expand-transition>

            <!-- Todo List -->
            <v-card elevation="2">
              <v-card-text class="pa-0">
                <div v-if="todoStore.loading" class="pa-8 text-center">
                  <v-progress-circular
                    indeterminate
                    color="primary"
                    size="64"
                  ></v-progress-circular>
                  <p class="mt-4 text-body-1">Loading tasks...</p>
                </div>

                <div v-else-if="todoStore.todos.length === 0" class="pa-8 text-center">
                  <v-icon size="64" color="grey-lighten-1" class="mb-4">
                    mdi-clipboard-text-outline
                  </v-icon>
                  <h3 class="text-h6 mb-2">No tasks yet</h3>
                  <p class="text-body-1 text-medium-emphasis mb-4">
                    Create your first task to get started!
                  </p>
                  <v-btn
                    color="primary"
                    variant="elevated"
                    @click="showCreateForm = true"
                  >
                    Create First Task
                  </v-btn>
                </div>

                <div v-else>
                  <v-list class="todo">
                    <v-list-item
                      v-for="(todo, index) in sortedTodos"
                      :key="todo.id"
                      class="todo-item"
                    >
                      <template v-slot:prepend>
                        <v-checkbox
                          :model-value="todo.status === 1"
                          @update:model-value="() => handleToggleStatus(todo.id)"
                          color="primary"
                        ></v-checkbox>
                      </template>

                      <div class="d-flex flex-column justify-start" style="min-height: 48px;">
                                              <v-list-item-title
                        :class="{ 'text-decoration-line-through': todo.status === 1 }"
                        class="text-body-1 font-weight-medium"
                      >
                          {{ todo.name }}
                        </v-list-item-title>

                        <v-list-item-subtitle
                          v-if="todo.notes"
                          class="text-body-2 text-medium-emphasis mt-1"
                        >
                          {{ todo.notes }}
                        </v-list-item-subtitle>
                      </div>

                      <template v-slot:append>
                        <div class="d-flex align-center">
                          <v-chip
                            :color="todo.status === 1 ? 'success' : 'warning'"
                            size="small"
                            class="mr-2"
                          >
                            {{ todo.status === 1 ? 'Done' : 'New' }}
                          </v-chip>
                          
                          <v-btn
                            icon="mdi-delete"
                            variant="text"
                            color="error"
                            size="small"
                            @click="handleDeleteTodo(todo.id)"
                          ></v-btn>
                        </div>
                      </template>
                    </v-list-item>
                  </v-list>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Snackbar for notifications -->
    <v-snackbar
      v-model="showSnackbar"
      :color="snackbarColor"
      :timeout="3000"
    >
      {{ snackbarMessage }}
    </v-snackbar>
  </v-app>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useTodoStore } from '@/stores/todo'

const router = useRouter()
const authStore = useAuthStore()
const todoStore = useTodoStore()

// Navigation
const drawer = ref(false)

// Form
const showCreateForm = ref(false)
const createForm = ref()
const createLoading = ref(false)

const newTodo = reactive({
  name: '',
  notes: ''
})

// Snackbar
const showSnackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')

// Validation rules
const nameRules = [
  (v: string) => !!v || 'Task name is required',
  (v: string) => v.length <= 200 || 'Task name must be less than 200 characters'
]

// Computed
const sortedTodos = computed(() => {
  return [...todoStore.todos].sort((a, b) => a.order - b.order)
})

// Methods
const showMessage = (message: string, color: string = 'success') => {
  snackbarMessage.value = message
  snackbarColor.value = color
  showSnackbar.value = true
}

const handleLogout = () => {
  authStore.logout()
  router.push('/')
  showMessage('Logged out successfully')
}

const handleCreateTodo = async () => {
  const { valid } = await createForm.value.validate()
  if (!valid) return

  createLoading.value = true
  try {
    const result = await todoStore.createTodo({
      name: newTodo.name,
      notes: newTodo.notes,
      order: todoStore.todos.length
    })
    
    if (result) {
      showMessage('Task created successfully!')
      newTodo.name = ''
      newTodo.notes = ''
      showCreateForm.value = false
    } else {
      showMessage('Failed to create task', 'error')
    }
  } catch (error) {
    showMessage('Failed to create task', 'error')
  } finally {
    createLoading.value = false
  }
}

const handleToggleStatus = async (id: string) => {
  const success = await todoStore.toggleTodoStatus(id)
  if (success) {
    showMessage('Task status updated')
  } else {
    showMessage('Failed to update task status', 'error')
  }
}

const handleDeleteTodo = async (id: string) => {
  const success = await todoStore.deleteTodo(id)
  if (success) {
    showMessage('Task deleted successfully')
  } else {
    showMessage('Failed to delete task', 'error')
  }
}

// Lifecycle
onMounted(async () => {
  authStore.initializeAuth()
  await todoStore.fetchTodos()
})
</script>

<style scoped>
.todo-item {
  border-bottom: 1px solid #e0e0e0;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-item:hover {
  background-color: #f5f5f5;
}
</style>
