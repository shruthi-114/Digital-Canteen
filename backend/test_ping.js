const http = require('http');
http.get('http://localhost:5000/api/menu', (res) => {
    let rawData = '';
    res.on('data', (chunk) => { rawData += chunk; });
    res.on('end', () => {
        try {
            const items = JSON.parse(rawData);
            items.forEach(i => console.log(i.name, '|| Image:', i.image ? i.image.substring(0, 50) : null));
        } catch (e) {
            console.error(e.message);
        }
    });
});
