// setup block
const data3 = {
    labels: [],
    datasets: [{
        label: 'Ch0',
        data: [],
        backgroundColor: 'rgba(75,192,192,0.5)',
        borderColor: 'rgba(75,192,192,1)',
        //yAxisID: 'y',
    }, {
        label: 'Ch1',
        data: [],
        backgroundColor: 'rgba(0,0,255,0.5)',
        borderColor: 'rgba(0,0,255,1)',
        //yAxisID: 'y1',
    }, {
        label: 'Ch2',
        data: [],
        backgroundColor: 'rgba(60,180,0,0.5)',
        borderColor: 'rgba(60,180,0,1)',
        //yAxisID: 'y1',
    }
        , {
        label: 'Ch3',
        data: [],
        backgroundColor: 'rgba(180,60,0,0.5)',
        borderColor: 'rgba(180,60,0,1)',
        //yAxisID: 'y1',
    }
    ]
};

// config block
const dataMap1 = { Ch0: 'ain0', Ch1: 'ain1', Ch2: 'ain2', Ch3: 'ain3' };
const config3 = {
    type: 'line',
    data: data3,
    options: {
        animation: false,  // disable animations
        interaction: {
            intersect: false
        },
        elements: {
            point: {
                radius: 0 // zero = don't plot the points
            },
            line: {
                borderWidth: 2, // sets the line weight
                tension: 0.1, // adds a little spline/curviness to the line
            },
        },
        scales: {
            x: {
                type: 'realtime',
                realtime: {
                    //delay: 100,
                    duration: 60000, // chart history (60000 = 60 seconds, with 1 Hz data)
                    ttl: undefined,
                    frameRate: 20,
                    onRefresh: chart => {
                        chart.data.datasets.forEach(dataset => {
                            //console.log(dataset)
                            dataset.data.push({
                                x: Date.now(),
                                //y: dataset.label === 'Ax' ? mpu6050_data.ax : dataset.label === 'Ay' ?mpu6050_data.ay : mpu6050_data.az
                                y: T8_AIN_data[dataMap1[dataset.label]],
                            });
                        });
                    }
                }
            },
            y: {
                suggestedMax: 1,
                suggestedMin: -1
                // ticks: {
                //     stepSize: 0.5
                //}
            },
        }
    }
};

// render init block
const ain_chart = new Chart(
    document.getElementById('ain_chart'),
    config3
);