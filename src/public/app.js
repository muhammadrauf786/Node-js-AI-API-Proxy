async function send() {
    const prompt = document.getElementById('prompt').value;
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = 'Loading...';
    try {
        const res = await fetch('/api/proxy', {
            method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({prompt})
        });
        const data = await res.json();
        resultDiv.innerHTML = data.result;
    } catch(e) { resultDiv.innerHTML = 'Error'; }
}
