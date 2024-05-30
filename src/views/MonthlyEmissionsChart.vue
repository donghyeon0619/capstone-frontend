<template>
    <div>
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </template>
  
  <script>
  import { Bar } from 'vue-chartjs'
  import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
  
  ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)
  
  export default {
    name: 'MonthlyEmissionsChart',
    props: {
      emissionsData: {
        type: Object,
        required: true
      }
    },
    computed: {
      chartData() {
        return {
          labels: Object.keys(this.emissionsData),
          datasets: [
            {
              label: 'Monthly Emissions (tCO₂e)',
              backgroundColor: '#42A5F5',
              data: Object.values(this.emissionsData)
            }
          ]
        }
      },
      chartOptions() {
        return {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      }
    }
  }
  </script>
  