<template>
  <div class="not-found-container">
    <!-- Abstract Art Background -->
    <div class="abstract-art">
      <div class="circle circle-1" />
      <div class="circle circle-2" />
      <div class="square square-1" />
    </div>

    <!-- Content -->
    <v-container class="not-found-content">
      <v-row
        justify="center"
        align="center"
        class="min-vh-100"
      >
        <v-col
          cols="12"
          md="6"
          class="text-center"
        >
          <v-card
            class="not-found-card"
            elevation="8"
          >
            <v-card-text class="pa-8">
              <!-- Sad Giraffe Face -->
              <div class="giraffe-face mb-6">
                <div class="giraffe-head">
                  <div class="giraffe-ears">
                    <div class="ear ear-left" />
                    <div class="ear ear-right" />
                  </div>
                  <div class="giraffe-face-details">
                    <div class="giraffe-eyes">
                      <div class="eye eye-left">
                        <div class="pupil" />
                        <div class="tear" />
                      </div>
                      <div class="eye eye-right">
                        <div class="pupil" />
                        <div class="tear" />
                      </div>
                    </div>
                    <div class="giraffe-nose" />
                    <div class="giraffe-mouth" />
                  </div>
                  <div class="giraffe-spots">
                    <div class="spot spot-1" />
                    <div class="spot spot-2" />
                    <div class="spot spot-3" />
                    <div class="spot spot-4" />
                  </div>
                </div>
              </div>

              <h1 class="text-h2 font-weight-bold mb-4 text-primary">
                404
              </h1>
              
              <h2 class="text-h4 mb-4">
                Oops! Page Not Found
              </h2>
              
              <p class="text-body-1 text-medium-emphasis mb-6">
                The page you're looking for doesn't exist. 
                Our sad giraffe is here to comfort you.
              </p>
              
              <div class="action-buttons">
                <v-btn
                  color="primary"
                  variant="elevated"
                  size="large"
                  class="mr-4 mb-2"
                  @click="$router.push('/')"
                >
                  <v-icon start>
                    mdi-home
                  </v-icon>
                  Go Home
                </v-btn>
                
                <v-btn
                  variant="outlined"
                  color="primary"
                  size="large"
                  class="mb-2"
                  @click="$router.go(-1)"
                >
                  <v-icon start>
                    mdi-arrow-left
                  </v-icon>
                  Go Back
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
// 404 Not Found view component
</script>

<style scoped>
.not-found-container {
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

.not-found-content {
  position: relative;
  z-index: 1;
}

.not-found-card {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95) !important;
}

/* Giraffe Face Styles */
.giraffe-face {
  display: flex;
  justify-content: center;
  align-items: center;
}

.giraffe-head {
  position: relative;
  width: 200px;
  height: 250px;
  background: linear-gradient(135deg, #f4d03f, #f39c12);
  border-radius: 100px 100px 60px 60px;
  margin: 0 auto;
}

.giraffe-ears {
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 60px;
}

.ear {
  width: 30px;
  height: 40px;
  background: #e67e22;
  border-radius: 50% 50% 0 0;
  position: relative;
}

.ear::after {
  content: '';
  position: absolute;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 15px;
  height: 20px;
  background: #d35400;
  border-radius: 50% 50% 0 0;
}

.giraffe-face-details {
  position: absolute;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
}

.giraffe-eyes {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.eye {
  position: relative;
  width: 35px;
  height: 35px;
  background: white;
  border-radius: 50%;
  border: 2px solid #e67e22;
}

.pupil {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 15px;
  height: 15px;
  background: #2c3e50;
  border-radius: 50%;
}

.tear {
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 12px;
  background: #3498db;
  border-radius: 0 0 2px 2px;
  animation: tearDrop 2s ease-in-out infinite;
}

.giraffe-nose {
  width: 20px;
  height: 15px;
  background: #e67e22;
  border-radius: 50%;
  margin: 0 auto 15px;
}

.giraffe-mouth {
  width: 40px;
  height: 20px;
  border: 3px solid #e67e22;
  border-top: none;
  border-radius: 20px 20px 0 0;
  margin: 0 auto;
  position: relative;
}

.giraffe-mouth::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 8px;
  background: #e67e22;
  border-radius: 0 0 15px 15px;
}

.giraffe-spots {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 160px;
  height: 200px;
}

.spot {
  position: absolute;
  background: #d35400;
  border-radius: 50%;
}

.spot-1 {
  width: 25px;
  height: 25px;
  top: 12px;
  left: 20px;
}

.spot-2 {
  width: 30px;
  height: 30px;
  top: 84px;
  right: -12px;
}

.spot-3 {
  width: 30px;
  height: 30px;
  bottom: 80px;
  left: 10px;
}

.spot-4 {
  width: 18px;
  height: 18px;
  bottom: 40px;
  right: 20px;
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

@keyframes tearDrop {
  0%, 100% { opacity: 0; transform: translateX(-50%) scale(0.5); }
  50% { opacity: 1; transform: translateX(-50%) scale(1); }
}

@media (max-width: 768px) {
  .giraffe-head {
    width: 150px;
    height: 180px;
  }
  
  .giraffe-ears {
    gap: 40px;
  }
  
  .ear {
    width: 25px;
    height: 30px;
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
