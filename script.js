function openReading(){

    document.getElementById("home-page").style.display = "none";

    document.getElementById("reading-page").style.display = "block";

}



function checkAnswers(){

    let score = 0;

    let answers = {

        q1:"masks",
        q2:"extra",
        q3:"pandemic",
        q4:"tons",
        q5:"waste",
        q6:"entered"

    };

    for(let key in answers){

        let userAnswer =
        document.getElementById(key).value.toLowerCase().trim();

        if(userAnswer === answers[key]){

            score++;

            document.getElementById(key).style.border =
            "3px solid green";

        }else{

            document.getElementById(key).style.border =
            "3px solid red";

        }

    }

    document.getElementById("result").innerHTML =
    "Your Reading Score: " + score + " / 6";

}