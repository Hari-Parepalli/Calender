const form = document.getElementById('calendar-form');
const resultDiv = document.getElementById('result');
const submitBtn = form.querySelector('.submit-btn');
const btnText = submitBtn.querySelector('.btn-text');
const btnIcon = submitBtn.querySelector('.btn-icon');

const monthNames = {
    january: 'January', february: 'February', march: 'March', april: 'April',
    may: 'May', june: 'June', july: 'July', august: 'August',
    september: 'September', october: 'October', november: 'November', december: 'December'
};

function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('loading', loading);
    btnText.textContent = loading ? 'Calculating...' : 'Find Day of Week';
    btnIcon.innerHTML = loading
        ? '<circle cx="12" cy="12" r="9" stroke-dasharray="40 20" stroke="currentColor" fill="none"/>'
        : '<path d="M5 12h14M13 6l6 6-6 6"/>';
}

function showResult(html, isError = false) {
    resultDiv.className = 'result' + (isError ? ' error' : '');
    resultDiv.innerHTML = html;
}

function formatDate(date, month, year) {
    const monthLabel = monthNames[month.toLowerCase()] || month;
    return `${monthLabel} ${date}, ${year}`;
}

form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const date = document.getElementById('date').value;
    const month = document.getElementById('month').value;
    const year = document.getElementById('year').value;

    setLoading(true);
    resultDiv.innerHTML = '';

    try {
        const response = await fetch('https://c-backend-production-3517.up.railway.app/api/dayofweek', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date, month, year })
        });
        const data = await response.json();

        if (data.day) {
            showResult(`
                <div class="result-card">
                    <div class="result-label">Day of the week</div>
                    <div class="result-day">${data.day}</div>
                    <div class="result-date">${formatDate(date, month, year)}</div>
                </div>
            `);
        } else {
            showResult(`
                <div class="result-card">
                    <div class="result-day">${data.error || 'Something went wrong'}</div>
                </div>
            `, true);
        }
    } catch {
        showResult(`
            <div class="result-card">
                <div class="result-day">Failed to connect to backend.</div>
            </div>
        `, true);
    } finally {
        setLoading(false);
    }
});
