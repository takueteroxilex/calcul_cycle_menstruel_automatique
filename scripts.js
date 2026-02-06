 function calculer(){
            let lastperiod = document.getElementById('lastperiod').value;
            let cycleLength =parseInt(document.getElementById('cycleLength').value);
            if (!lastperiod || !cycleLength) {
                 alert("veuiller remplir tous les champs");
                return
            }
            let lastDate = new Date(lastperiod);
             //prochaines regles
             let nextperiod = new Date(lastDate);
            nextperiod.setDate(nextperiod.getDate() + cycleLength);
            //ovulation(14 jours avant)
            let ovulation = new Date(nextperiod);
            ovulation.setDate(ovulation.getDate() - 14);
            //periode fertille
            let fertilerstart = new Date(ovulation);
            fertilerstart.setDate(fertilerstart.getDate() + 3);
            let fertileEnd =new Date(ovulation);
            fertileEnd.setDate(fertileEnd.getDate() + 3);
            document.getElementById('result').innerHTML=` <p>date__<b>prochaines règles :</b>${nextperiod.toLocaleDateString()}<P/><p>ovulation__<b>ovulation :</b>${ovulation.toLocaleDateString()} </p><p>periode fertile__<b>periode fertile :</b> du ${fertilerstart.toLocaleDateString()} au ${fertileEnd.toLocaleDateString()}</p>` ;
        }