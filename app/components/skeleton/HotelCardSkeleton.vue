<template>
  <div class="animate-pulse h-auto self-start bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden flex flex-col p-3">
    
    <div class="bg-gray-200 h-48 w-full rounded-xl mb-4"></div>
    
    <div class="px-1 space-y-4">
      
      <div class="flex justify-between items-center">
        <div class="h-4 bg-gray-200 rounded w-24"></div>
        <div class="h-4 bg-gray-200 rounded w-16"></div> 
      </div>

      <div class="h-6 bg-gray-300 rounded-md w-3/4"></div>

      <div class="h-4 bg-gray-200 rounded-md w-1/2"></div>

      <div class="flex flex-wrap gap-2 pt-2">
        <div v-for="i in 4" :key="i" class="h-7 bg-gray-100 rounded-full w-16"></div>
      </div>

      <div class="h-8 bg-gray-100 rounded-lg w-1/2 mx-auto"></div>

      <div class="border-t border-gray-50 my-2"></div>

      <div class="space-y-2 py-2">
        <div class="flex justify-between items-center">
          <div class="h-4 bg-gray-200 rounded w-20"></div>
          <div class="h-4 bg-gray-100 rounded w-16"></div>
        </div>
        <div class="flex justify-between items-center">
          <div class="h-6 bg-gray-300 rounded w-24"></div>
          <div class="h-4 bg-gray-200 rounded w-20"></div>
        </div>
      </div>

      <div class="h-12 bg-gray-200 rounded-xl w-full mt-2"></div>
      
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
