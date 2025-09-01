<template>
  <div class="auth-container">
    <!-- Abstract Art Background -->
    <div class="abstract-art">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="square square-1"></div>
      <div class="triangle triangle-1"></div>
    </div>

    <!-- Content -->
    <v-container class="auth-content">
      <v-row justify="center" align="center" class="min-vh-100">
        <v-col cols="12" lg="10" xl="8">
          <v-card class="auth-card" elevation="8">
            <v-card-title class="text-center text-h4 font-weight-bold pa-6 text-primary">
              Welcome to TodoApp
            </v-card-title>
            
            <v-card-text class="pa-0">
              <v-row no-gutters>
                <!-- Login Form -->
                <v-col cols="12" md="6" class="pa-6">
                  <div class="form-section">
                    <h2 class="text-h5 font-weight-bold mb-4 text-center">
                      <v-icon size="32" color="primary" class="mr-2">mdi-login</v-icon>
                      Sign In
                    </h2>
                    
                    <v-form @submit.prevent="handleLogin" ref="loginForm">
                      <v-text-field
                        v-model="loginData.email"
                        label="Email"
                        type="email"
                        variant="outlined"
                        :rules="emailRules"
                        required
                        class="mb-4"
                      />
                      
                      <v-text-field
                        v-model="loginData.password"
                        label="Password"
                        type="password"
                        variant="outlined"
                        :rules="passwordRules"
                        required
                        class="mb-6"
                      />
                      
                      <v-btn
                        id="sign-in-button"
                        type="submit"
                        color="primary"
                        variant="elevated"
                        size="large"
                        block
                        :loading="loginLoading"
                        :disabled="loginLoading"
                      >
                        Sign In
                      </v-btn>
                    </v-form>
                  </div>
                </v-col>
                
                <!-- Divider -->
                <v-divider vertical class="d-none d-md-block"></v-divider>
                
                <!-- Register Form -->
                <v-col cols="12" md="6" class="pa-6">
                  <div class="form-section">
                    <h2 class="text-h5 font-weight-bold mb-4 text-center">
                      <v-icon size="32" color="primary" class="mr-2">mdi-account-plus</v-icon>
                      Create Account
                    </h2>
                    
                    <v-form @submit.prevent="handleRegister" ref="registerForm">
                      <v-text-field
                        v-model="registerData.email"
                        label="Email"
                        type="email"
                        variant="outlined"
                        :rules="emailRules"
                        required
                        class="mb-4"
                      />
                      
                      <v-text-field
                        v-model="registerData.password"
                        label="Password"
                        type="password"
                        variant="outlined"
                        :rules="passwordRules"
                        required
                        class="mb-4"
                      />
                      
                      <v-text-field
                        v-model="registerData.confirmPassword"
                        label="Confirm Password"
                        type="password"
                        variant="outlined"
                        :rules="[...passwordRules, confirmPasswordRule]"
                        required
                        class="mb-6"
                      />
                      
                      <v-btn
                        type="submit"
                        color="primary"
                        variant="elevated"
                        size="large"
                        block
                        :loading="registerLoading"
                        :disabled="registerLoading"
                      >
                        Create Account
                      </v-btn>
                    </v-form>
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    
    <!-- Snackbar for notifications -->
    <v-snackbar
      v-model="showSnackbar"
      :color="snackbarColor"
      :timeout="3000"
    >
      {{ snackbarMessage }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

// Form refs
const loginForm = ref()
const registerForm = ref()

// Form data
const loginData = reactive({
  email: '',
  password: ''
})

const registerData = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

// Loading states
const loginLoading = ref(false)
const registerLoading = ref(false)

// Snackbar
const showSnackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')

// Validation rules

const emailRules = [
  (v: string) => !!v || 'Email is required',
  (v: string) => /.+@.+\..+/.test(v) || 'Email must be valid'
]

const passwordRules = [
  (v: string) => !!v || 'Password is required',
  (v: string) => v.length >= 6 || 'Password must be at least 6 characters'
]

const confirmPasswordRule = (v: string) => {
  return v === registerData.password || 'Passwords must match'
}

// Methods
const showMessage = (message: string, color: string = 'success') => {
  snackbarMessage.value = message
  snackbarColor.value = color
  showSnackbar.value = true
}

const handleLogin = async () => {
  const { valid } = await loginForm.value.validate()
  if (!valid) return

  loginLoading.value = true
  try {
    const success = await authStore.login(loginData)
    if (success) {
      showMessage('Login successful!')
      router.push('/todo')
    } else {
      showMessage('Invalid email or password', 'error')
    }
  } catch (error) {
    showMessage('Login failed. Please try again.', 'error')
  } finally {
    loginLoading.value = false
  }
}

const handleRegister = async () => {
  const { valid } = await registerForm.value.validate()
  if (!valid) return

  registerLoading.value = true
  try {
    const success = await authStore.register(registerData)
    if (success) {
      showMessage('Account created successfully!')
      router.push('/todo')
    } else {
      showMessage('Registration failed. Please try again.', 'error')
    }
  } catch (error) {
    showMessage('Registration failed. Please try again.', 'error')
  } finally {
    registerLoading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.abstract-art {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.1;
}

.circle-1 {
  width: 400px;
  height: 400px;
  background: linear-gradient(45deg, #ffcf33, #ff6b35);
  top: -200px;
  right: -200px;
  animation: float 8s ease-in-out infinite;
}

.circle-2 {
  width: 250px;
  height: 250px;
  background: linear-gradient(45deg, #4ecdc4, #44a08d);
  bottom: -125px;
  left: -125px;
  animation: float 10s ease-in-out infinite reverse;
}

.square {
  position: absolute;
  opacity: 0.1;
  transform: rotate(45deg);
}

.square-1 {
  width: 120px;
  height: 120px;
  background: linear-gradient(45deg, #a8edea, #fed6e3);
  top: 30%;
  right: 15%;
  animation: rotate 15s linear infinite;
}

.triangle {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0.1;
}

.triangle-1 {
  border-left: 60px solid transparent;
  border-right: 60px solid transparent;
  border-bottom: 104px solid #ffcf33;
  top: 20%;
  left: 10%;
  animation: float 12s ease-in-out infinite;
}

.auth-content {
  position: relative;
  z-index: 1;
}

.auth-card {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95) !important;
}

.form-section {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes rotate {
  from { transform: rotate(45deg); }
  to { transform: rotate(405deg); }
}

@media (max-width: 960px) {
  .form-section {
    padding: 2rem 0;
  }
}
</style>
