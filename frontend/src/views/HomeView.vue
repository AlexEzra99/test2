<template>
  <div class="home-container">
    <!-- Abstract Art Background -->
    <div class="abstract-art">
      <div class="circle circle-1" />
      <div class="circle circle-2" />
      <div class="circle circle-3" />
      <div class="square square-1" />
      <div class="square square-2" />
      <div class="triangle triangle-1" />
      <div class="triangle triangle-2" />
    </div>

    <!-- Content -->
    <v-container class="home-content">
      <v-row
        justify="center"
        align="center"
        class="min-vh-100"
      >
        <v-col
          cols="12"
          md="8"
          lg="6"
        >
          <v-card
            class="home-card"
            elevation="8"
          >
            <v-card-text class="text-center pa-8">
              <h1 class="text-h2 font-weight-bold mb-4 text-primary">
                🚀 TodoApp
              </h1>
              
              <p class="text-h5 mb-6">
                The most <strong>awesome</strong> todo application you'll ever use!
              </p>
              
              <div class="features mb-8">
                <div class="feature-item">
                  <v-icon
                    size="32"
                    color="primary"
                    class="mb-2"
                  >
                    mdi-check-circle
                  </v-icon>
                  <h3 class="text-h6">
                    Lightning Fast
                  </h3>
                  <p>Built with modern technologies for optimal performance</p>
                </div>
                
                <div class="feature-item">
                  <v-icon
                    size="32"
                    color="primary"
                    class="mb-2"
                  >
                    mdi-shield-check
                  </v-icon>
                  <h3 class="text-h6">
                    Secure
                  </h3>
                  <p>JWT authentication keeps your data safe and private</p>
                </div>
                
                <div class="feature-item">
                  <v-icon
                    size="32"
                    color="primary"
                    class="mb-2"
                  >
                    mdi-devices
                  </v-icon>
                  <h3 class="text-h6">
                    Responsive
                  </h3>
                  <p>Works perfectly on desktop, tablet, and mobile</p>
                </div>
              </div>
              
              <div class="action-buttons">
                <v-btn
                  size="large"
                  color="primary"
                  variant="elevated"
                  class="mr-4 mb-2"
                  @click="$router.push('/auth')"
                >
                  <v-icon start>
                    mdi-login
                  </v-icon>
                  Get Started
                </v-btn>
                
                <v-btn
                  size="large"
                  variant="outlined"
                  color="primary"
                  class="mb-2"
                  @click="$router.push('/auth')"
                >
                  <v-icon start>
                    mdi-account-plus
                  </v-icon>
                  Sign Up
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup lang="ts">
// Home view component
</script>

<style scoped>
.home-container {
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
  width: 300px;
  height: 300px;
  background: linear-gradient(45deg, #ffcf33, #ff6b35);
  top: -150px;
  right: -150px;
  animation: float 6s ease-in-out infinite;
}

.circle-2 {
  width: 200px;
  height: 200px;
  background: linear-gradient(45deg, #4ecdc4, #44a08d);
  bottom: -100px;
  left: -100px;
  animation: float 8s ease-in-out infinite reverse;
}

.circle-3 {
  width: 150px;
  height: 150px;
  background: linear-gradient(45deg, #ff9a9e, #fecfef);
  top: 50%;
  left: 10%;
  animation: float 7s ease-in-out infinite;
}

.square {
  position: absolute;
  opacity: 0.1;
  transform: rotate(45deg);
}

.square-1 {
  width: 100px;
  height: 100px;
  background: linear-gradient(45deg, #a8edea, #fed6e3);
  top: 20%;
  right: 20%;
  animation: rotate 10s linear infinite;
}

.square-2 {
  width: 80px;
  height: 80px;
  background: linear-gradient(45deg, #ffecd2, #fcb69f);
  bottom: 30%;
  right: 10%;
  animation: rotate 12s linear infinite reverse;
}

.triangle {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0.1;
}

.triangle-1 {
  border-left: 50px solid transparent;
  border-right: 50px solid transparent;
  border-bottom: 86px solid #ffcf33;
  top: 15%;
  left: 5%;
  animation: float 9s ease-in-out infinite;
}

.triangle-2 {
  border-left: 30px solid transparent;
  border-right: 30px solid transparent;
  border-bottom: 52px solid #4ecdc4;
  bottom: 20%;
  left: 60%;
  animation: float 11s ease-in-out infinite reverse;
}

.home-content {
  position: relative;
  z-index: 1;
}

.home-card {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95) !important;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.feature-item {
  text-align: center;
  padding: 1rem;
}

.feature-item h3 {
  margin-bottom: 0.5rem;
  color: #000;
}

.feature-item p {
  color: #666;
  font-size: 0.9rem;
}

.action-buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes rotate {
  from { transform: rotate(45deg); }
  to { transform: rotate(405deg); }
}

@media (max-width: 768px) {
  .features {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .action-buttons .v-btn {
    width: 100%;
    max-width: 300px;
  }
}
</style>
