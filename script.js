const RedColor = "hsl(10, 79%, 65%)";
const BlueColor = "hsl(186, 34%, 65%)";
const HoverRedColor = "hsl(10, 79%, 72%)";
const HoverBlueColor = "hsl(186, 34%, 72%)";
const Brown = 'hsl(25, 47%, 15%)';
const Red100 = 'hsl(26, 66%, 93%)';

async function fetchData() {
  try {
    const response = await fetch("./data.json");

    if (!response.ok) {
      throw new Error(`HTTP error! Status ${response.status}`);
    }

    return await response.json();
  } catch (err) {
    console.log("Failed to fetch data: ", err);
    return null;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
    const data = await fetchData();
    const canvas = document.getElementById("amountChart");
    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: data.map((element) => element.day),
            datasets: [{
                data: data.map((element) => element.amount),
                borderWidth: 1,
                borderRadius: 4,
                backgroundColor: [
                    RedColor,
                    RedColor,
                    BlueColor,
                    RedColor,
                    RedColor,
                    RedColor,
                    RedColor,
                ],
                hoverBackgroundColor: [
                    HoverRedColor,
                    HoverRedColor,
                    HoverBlueColor,
                    HoverRedColor,
                    HoverRedColor,
                    HoverRedColor,
                    HoverRedColor,
                ],
                borderSkipped: false
            }],
        },
        options: {
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    enabled: true,
                    yAlign: 'bottom',
                    caretPadding: 8,
                    caretSize: 0,
                    backgroundColor: Brown,
                    displayColors: false, 
                    bodyColor: Red100,
                    callbacks: {
                        title: function () {
                            return ''
                        },
                        label: (context) => `$${context.raw}`
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false,
                    },
                    border: {
                        display: false
                    }
                },
                y: {
                    display: false,
                    grid: {
                        drawBorder: false,
                        display: false
                    },
                    suggestedMax: 70
                },
            },
        },
    });
});
