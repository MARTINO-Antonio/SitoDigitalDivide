function mostraSezioneAttiva()
{
    const tabSelezionataId = document.querySelector('nav input[name="tabs"]:checked').id;
    const tutteLeSezioni = document.getElementsByClassName('content');

    for (let i = 0; i < tutteLeSezioni.length; i++)
    {
        const sezione = tutteLeSezioni[i];
        const tabCollegata = sezione.getAttribute('data-for');

        if (tabCollegata === tabSelezionataId)
        {
            sezione.style.display = 'block';
        }
        else
        {
            sezione.style.display = 'none';
        }
    }
}


// Mostra riepilogo dei dati inseriti nel form
function mostraFeedback()
{
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirmaPassword = document.getElementById("confirmaPassword").value;
    var paese = document.getElementById("paese").value;
    
    var sesso = "Non selezionato";
    if (document.getElementById("maschio").checked)
    {
        sesso = "Maschio";
    }
    else if (document.getElementById("femmina").checked)
    {
        sesso = "Femmina";
    }

    var termini = document.getElementById("termini").checked;
    var terminiText = "Non accettato";
    if (termini)
    {
        terminiText = "Accettato";
    }

    var feedbackDiv = document.getElementById("feedback");
    feedbackDiv.innerHTML = 
        "<p>Nome: " + nome + "</p>" +
        "<p>Email: " + email + "</p>" +
        "<p>Password: " + password + "</p>" +
        "<p>Conferma Password: " + confirmaPassword + "</p>" +
        "<p>Paese: " + paese + "</p>" +
        "<p>Sesso: " + sesso + "</p>" +
        "<p>Accettazione Termini: " + terminiText + "</p>";
}

// Inizializza il grafico a barre sull'accesso a Internet
function inizializzaGraficoAccessoInternet()
{
    new Chart(document.getElementById("graficoAccessoInternet"),
    {
        type: "bar",
        data:
        {
            labels: ["Aree Urbane", "Aree Rurali"],
            datasets: [
            {
                label: "% di famiglie con accesso a Internet",
                data: [92, 65],
                backgroundColor: ["#33CC36", "#33CCCC"]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: "Disparità nell'accesso a Internet (2024)"
                }
            }
        }
    });
}

// Inizializza il grafico lineare sulle competenze digitali
function inizializzaGraficoCompetenzeDigitali()
{
    new Chart(document.getElementById("graficoCompetenzeDigitali"),
    {
        type: "line",
        data:
        {
            labels: ["15-24", "25-34", "35-44", "45-54", "55-64", "65+"],
            datasets: [
            {
                label: "% con competenze digitali di base",
                data: [87, 78, 66, 52, 35, 18],
                borderColor: "#33CC36",
                backgroundColor: "#33CC3677",
                fill: true,
                tension: 0.3
            }]
        },
        options:
        {
            responsive: true,
            plugins:
            {
                title:
                {
                    display: true,
                    text: "Competenze digitali per fascia d’età (UE - 2023)"
                }
            },
            scales:
            {
                y:
                {
                    min: 0,
                    max: 100,
                    ticks: { stepSize: 20 }
                }
            }
        }
    });
}

// Gestione apertura del popup di registrazione
function gestisciPopupRegistrazione()
{
    const formRegistrazione = document.querySelector('#form form');
    const popup = document.getElementById('popupRegistrazione');
    const bottoneChiudi = document.getElementById('chiudiPopup');

    formRegistrazione.addEventListener('submit', function (e)
    {
        e.preventDefault();
        popup.style.display = 'flex';
        formRegistrazione.reset();
    });

    bottoneChiudi.addEventListener('click', function ()
    {
        popup.style.display = 'none';
    });
}

// Associa l'evento di cambio tab per mostrare la sezione corretta
function abilitaCambioTab()
{
    const radioTabs = document.getElementsByName('tabs');
    for (let i = 0; i < radioTabs.length; i++)
    {
        radioTabs[i].addEventListener('change', mostraSezioneAttiva);
    }
}

// Inizializzazione generale al caricamento della pagina
window.addEventListener('DOMContentLoaded', function ()
{
    mostraSezioneAttiva();
    inizializzaGraficoAccessoInternet();
    inizializzaGraficoCompetenzeDigitali();
    gestisciPopupRegistrazione();
    abilitaCambioTab();

    // Associa feedback al bottone
    document.getElementById("showFeedbackBtn").addEventListener("click", mostraFeedback);
});