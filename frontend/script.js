fetch('http://localhost:3000/gifts')
.then(res => res.json())
.then(data => {
    const tbody = document.querySelector('#gifts-table tbody');
    data.forEach(gift => {
        const row = `<tr>
        <td>${gift.id}</td>
        <td>${gift.name}</td>
        <td>${gift.recipient}</td>
        <td>${gift.price}</td>
        <td>${gift.bought}</td>
        <td>${gift.note}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
})
.catch(err => console.error('Error al cargar los regalos', err));
