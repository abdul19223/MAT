
function binomialTheorem(){
    var learnPage =  document.getElementById("binomieal-theorem-learn").style;
    var learnExit = document.getElementById("binomial-theorem-close").style;
    learnPage.left = "145px";
    learnExit.left = "1650px";  
}

function leaveBinomialTheorem(){
    var learnPage =  document.getElementById("binomieal-theorem-learn").style;
    var learnExit = document.getElementById("binomial-theorem-close").style;
    learnPage.left = "14500px";
    learnExit.left = "165000px"; 
}

function theoremOfArithmatic(){
    var learnPage =  document.getElementById("the-theorem-of-arithmatic-learn").style;
    var learnExit = document.getElementById("the-theorem-of-arithmatic-close").style;
    learnPage.left = "145px";
    learnExit.left = "1650px"; 
}

function leaveTheoremOfArithmatic(){
    var learnPage =  document.getElementById("the-theorem-of-arithmatic-learn").style;
    var learnExit = document.getElementById("the-theorem-of-arithmatic-close").style;
    learnPage.left = "14500px";
    learnExit.left = "165000px"; 
}

function logorithm(){
    var learnPage =  document.getElementById("logorithm-learn").style;
    var learnExit = document.getElementById("logorithm-close").style;
    learnPage.left = "145px";
    learnExit.left = "1650px"; 
}

function logorithmLeave(){
    var learnPage =  document.getElementById("logorithm-learn").style;
    var learnExit = document.getElementById("logorithm-close").style;
    learnPage.left = "14500px";
    learnExit.left = "165000px"; 
}

function summation(){
    var learnPage =  document.getElementById("summation-learn").style;
    var learnExit = document.getElementById("summation-close").style;
    learnPage.left = "145px";
    learnExit.left = "1650px"; 
}

function summationLeave(){
    var learnPage =  document.getElementById("summation-learn").style;
    var learnExit = document.getElementById("summation-close").style;
    learnPage.left = "14500px";
    learnExit.left = "165000px"; 
}

function bTRFormQuestionFirstRight(){
    var a = document.getElementById('b-t-r-form-question-first-1');
    var b = document.getElementById('b-t-r-form-question-first-2');
    var c = document.getElementById('b-t-r-form-question-first-3');
    var d = document.getElementById('b-t-r-form-question-first-4');
    var next = document.getElementById('b-t-r-after-q1');
    a.style.backgroundColor = "#090909";
    a.style.color = "#090909";
    b.style.backgroundColor = "#55FB48";
    b.style.color = "#FFFFFF";
    c.style.backgroundColor = "#090909";
    c.style.color = "#090909";
    d.style.backgroundColor = "#090909";
    d.style.color = "#090909";
    next.style.visibility = "visible";
}

function bTRFormQuestionFirstWrong1(){
    var a = document.getElementById('b-t-r-form-question-first-1');
    a.style.backgroundColor = "#090909";
    a.style.color = "#090909";
}

function bTRFormQuestionFirstWrong3(){
    var c = document.getElementById('b-t-r-form-question-first-3');
    c.style.backgroundColor = "#090909";
    c.style.color = "#090909";
}

function bTRFormQuestionFirstWrong4(){
    var d = document.getElementById('b-t-r-form-question-first-4');
    d.style.backgroundColor = "#090909";
    d.style.color = "#090909";
}

function baselProblem(){
    var learnPage =  document.getElementById("basel-problem-learn").style;
    var learnExit = document.getElementById("basel-problem-close").style;
    learnPage.left = "145px";
    learnExit.left = "1650px";  
}

function leaveBaselProblem(){
    var learnPage =  document.getElementById("basel-problem-learn").style;
    var learnExit = document.getElementById("basel-problem-close").style;
    learnPage.left = "14500px";
    learnExit.left = "165000px"; 
}

function trigonometry(){
    var learnPage =  document.getElementById("trigonometry-learn").style;
    var learnExit = document.getElementById("triginometry-close").style;
    learnPage.left = "145px";
    learnExit.left = "1650px"; 
}

function leaveTriginometry(){
    var learnPage =  document.getElementById("trigonometry-learn").style;
    var learnExit = document.getElementById("triginometry-close").style;
    learnPage.left = "14500px";
    learnExit.left = "165000px"; 
}


function checkFudamentalInputBox(){
    var fundamentalArithmaticQOneOne = document.getElementById('f-t-a-q-1-1');
    var fundamentalArithmaticQOneTwo = document.getElementById('f-t-a-q-1-2');
    var fundamentalArithmaticQOneThree = document.getElementById('f-t-a-q-1-3');
    var fundamentalArithmaticQOneFour = document.getElementById('f-t-a-q-1-4');
    var fundamentalArithmaticMoveNextButtonOne = document.getElementById('submit-fundamental-q-1');

    if(fundamentalArithmaticQOneOne.value.length == 1 && fundamentalArithmaticQOneTwo.value.length == 1 && fundamentalArithmaticQOneThree.value.length == 1 && fundamentalArithmaticQOneFour.value.length == 1){
        var moveToNextFundamental = document.getElementById('submit-fundamental-q-1')
        moveToNextFundamental.style.backgroundColor = "#45b6fe"
        moveToNextFundamental.style.color = "#FFFFFF"
        console.log('done')
        fundamentalArithmaticMoveNextButtonOne.onclick = verifyFudamentalInputBox
    } else {
        var moveToNextFundamental = document.getElementById('submit-fundamental-q-1')
        moveToNextFundamental.style.backgroundColor = "#090909"
        moveToNextFundamental.style.color = "#090909"
        console.log('done')
        fundamentalArithmaticMoveNextButtonOne.onclick = null
    }
}

function verifyFudamentalInputBox(){
    var fundamentalArithmaticQOneOne = document.getElementById('f-t-a-q-1-1');
    var fundamentalArithmaticQOneTwo = document.getElementById('f-t-a-q-1-2');
    var fundamentalArithmaticQOneThree = document.getElementById('f-t-a-q-1-3');
    var fundamentalArithmaticQOneFour = document.getElementById('f-t-a-q-1-4');
    var effeciencyStringFundamental = fundamentalArithmaticQOneOne.value + fundamentalArithmaticQOneTwo.value +  fundamentalArithmaticQOneThree.value +  fundamentalArithmaticQOneFour.value
    var valueCheckingOne = fundamentalArithmaticQOneOne.value + fundamentalArithmaticQOneFour.value
    console.log(effeciencyStringFundamental)
    if (effeciencyStringFundamental.indexOf('x') > -1 && effeciencyStringFundamental.indexOf('y') > -1 && effeciencyStringFundamental.indexOf('a') > -1 && effeciencyStringFundamental.indexOf('b') > -1){
        console.log('Its There')
        if(valueCheckingOne == "xy" || valueCheckingOne == "yx" || valueCheckingOne == "ab" || valueCheckingOne == "ba"){
            var changeVisableNextSectOne = document.getElementById('fundamental-arithmatic-after-q1-text');
            changeVisableNextSectOne.style.visibility = "visible"
            console.log('visable')
        }
    }
}

var trigonometrySlider = document.getElementById('triangle-ratio-slider');
var root = document.documentElement;

trigonometrySlider.addEventListener("input", (e) => {
    root.style.setProperty("--radius", e.target.value + "px");
    root.style.setProperty("--left", e.target.value + "px");
    root.style.setProperty("--top", (78.13-e.target.value) + "px");
})

 function trigonometryExCheck() {
    var trigonometryNum = document.getElementById('trigonometry-ex-multiply');
    var trigonometryFunc = document.getElementById('trigonometry-ex-func');
    var trigonometryDeg = document.getElementById('trigonometry-ex-deg');
    var trigonometryNextTwo = document.getElementById('trigonometry-next-two');
    if (trigonometryNum.value == "15" && trigonometryFunc.value == "tan" && trigonometryDeg.value == "60"){
        trigonometryNextTwo.style.visibility = "visible";
        console.log('pass')
    }
    console.log('Mabye')
 }

function logQOne(){
    var logQOneInput = document.getElementById('log-q-1-input');
    var logQOneAfter = document.getElementById('log-after-q-1');
    if (logQOneInput.value != "2"){
        logQOneAfter.style.visibility = "hidden";
    } else {
        logQOneAfter.style.visibility = "visible";
        console.log('You got it right.');
    }
}

function logQTwo(){
    var logQOneInput = document.getElementById('log-q-2-input');
    var logQOneAfter = document.getElementById('log-after-q-2');
    if (logQOneInput.value == "a+b" || logQOneInput.value == "b+a"){
        logQOneAfter.style.visibility = "visible";
        console.log('You got it right.');
    } else {
        logQOneAfter.style.visibility = "hidden";
    }
}
