// pobranie elementów
const capitalInput = document.getElementById('capitalInput');
const searchBtn = document.getElementById('searchBtn');
const tableBody = document.getElementById('tableBody');

// nasłuchiwanie kliknięcia
searchBtn.addEventListener('click', function() {
  const capital = capitalInput.value.trim();

  // wyczyść poprzednie dane
  tableBody.innerHTML = '';

  // pobierz dane z API
  fetch('https://restcountries.com/v3.1/capital/' + capital)
    .then(response => response.json())
    .then(data => {
      data.forEach(country => {
        const name = country.name.common;
        const capital = country.capital ? country.capital.join(', ') : '-';
        const population = country.population;
        const region = country.region;
        const subregion = country.subregion;

        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${name}</td>
          <td>${capital}</td>
          <td>${population.toLocaleString()}</td>
          <td>${region}</td>
          <td>${subregion}</td>
        `;
        tableBody.appendChild(row);
      });
    });
});
