let deliveries = 0;
let deliveryData = [];

function sendDelivery(from, to) {
  deliveries++;
  const cost = Math.floor(Math.random() * 20) + 10;
  const time = Math.floor(Math.random() * 10) + 5;

  alert(`Entrega de ${from} para ${to} realizada!\nCusto: ${cost} | Tempo: ${time}s`);

  deliveryData.push({x: deliveries, y: cost});
  updateChart();
}

let chart;

function updateChart() {
  if (!chart) {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    chart = new Chart(ctx, {
      type: 'line',
      data: {
        datasets: [{
          label: 'Custo das Entregas',
          data: deliveryData,
          borderColor: 'blue',
          fill: false
        }]
      },
      options: {
        scales: {
          x: { title: { display: true, text: 'Entrega' } },
          y: { title: { display: true, text: 'Custo' } }
        }
      }
    });
  } else {
    chart.data.datasets[0].data = deliveryData;
    chart.update();
  }
}
