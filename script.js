const spinner = document.getElementById('loading-spinner');
const inputbox = document.getElementById('country-input');
const btnSearch = document.getElementById('search-btn');
const countryinf = document.getElementById('country-info');
const bcountries = document.getElementById('bordering-countries');
const err = document.getElementById('error-message');

spinner.classList.add("hidden");

async function searchCountry(countryName) {
    try {
        countryinf.innerHTML = '';
        bcountries.innerHTML = '';
        err.innerHTML = '';
        // Show loading spinner
        spinner.classList.remove("hidden");
        spinner.style.display;
        // Fetch country data
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        const data = await response.json();
        const country = data[0];
        console.log(data[0].borders);
        // Update DOM
        countryinf.innerHTML = `
        <h2>${country.name.common}</h2>
        <p><strong>Capital:</strong> ${country.capital[0]}</p>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;
        // Fetch bordering countries
        if(!country.borders || country.borders.length === 0){
            bcountries.innerHTML = `<p>No bordering countries</p>`;
            return;
        }
        for(const code of country.borders){
            const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
            if(!borderResponse.ok){
                continue;
            }
            const borderData = await borderResponse.json();
            const borderCountry = borderData[0];

            bcountries.innerHTML += `<article class = "border-item"><p>${borderCountry.name.common}</p>
            <img src = "${borderCountry.flags.svg}" alt= "${borderCountry.name.common}flag" width ="80"></article>`;
        }
        // Update bordering countries section
        
    } catch (error) {
        // Show error message
        err.innerText = error;
    } finally {
        // Hide loading spinner
        spinner.classList.add("hidden");
    }
}

// Event listeners
btnSearch.addEventListener('click', () => {
    const country = document.getElementById('country-input').value;
    searchCountry(country);
});

inputbox.addEventListener('keydown', function(event){
    if(event.key === 'Enter'){
        const country = document.getElementById('country-input').value;
        searchCountry(country);
    }
});