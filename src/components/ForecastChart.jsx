import 'chart.js/auto';
import { Line } from 'react-chartjs-2';

function ForecastChart({ forecast, isNight }) {
    if (!forecast?.list?.length) {
        return <p className="mb-0">Previsioni non disponibili.</p>;
    }

    // orari delle previsioni nel fuso della città
    const labels = forecast.list.map((item) => {
        const localTime = new Date((item.dt + forecast.city.timezone) * 1000);

        return localTime.toLocaleString('it-IT', {
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'UTC',
        });
    });

    const temperatures = forecast.list.map((item) => item.main.temp);
    const textColor = isNight ? '#e7e2f5' : '#536476';

    const data = {
        labels,
        datasets: [
            {
                label: 'Temperatura (°C)',
                data: temperatures,
                borderColor: isNight ? '#b9a7ff' : '#238dcc',
                backgroundColor: isNight
                    ? 'rgba(185, 167, 255, 0.2)'
                    : 'rgba(35, 141, 204, 0.18)',
                fill: true,
                tension: 0.35,
                pointRadius: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
        },
        scales: {
            x: {
                ticks: { color: textColor, maxTicksLimit: 6 },
                grid: { display: false },
            },
            y: {
                ticks: { color: textColor, callback: (value) => `${value} °C` },
                grid: {
                    color: isNight ? 'rgba(255, 255, 255, 0.12)' : '#e5ddd2',
                },
            },
        },
    };

    return (
        <div style={{ position: 'relative', height: 300 }}>
            <Line data={data} options={options} />
        </div>
    );
}

export default ForecastChart;