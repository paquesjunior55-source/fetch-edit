async function getCountries() {

    const countriesDiv = document.getElementById("countries");

    try {

        countriesDiv.innerHTML = "Loading countries...";


        const response = await fetch(
            "https://countriesnow.space/api/v0.1/countries/flag/images"
        );


        if (!response.ok) {
            throw new Error("Failed to fetch countries");
        }


        const data = await response.json();


        countriesDiv.innerHTML = "";


        data.data.slice(0, 12).forEach(function(country) {

            countriesDiv.innerHTML += `

                <div class="country-card">

                    <img src="${country.flag}" 
                    alt="${country.name} flag">

                    <h3>${country.name}</h3>

                </div>

            `;

        });


        console.log(data);


    } catch (error) {

        countriesDiv.innerHTML = "Error loading countries";

        console.error("Error:", error.message);

    }

}