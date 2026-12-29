let firstName = prompt('Enter your first name');
let lastName = prompt('Enter your last name ');
let studentName = firstName + ' ' + lastName;
console.log('Studentname:'+studentName);

let english = +prompt('Enter your english marks');
let computer = +prompt('Enter your computer marks');
let math = +prompt('Enter your math marks');
let chemistry = +prompt('Enter your chemistry marks');
let physics = +prompt('Enter your physics marks');


function calculateTotal (e,c,m,p,ch) {
    let total = e+c+m+p+ch;
    return total;
};

let totalMarks = calculateTotal(
    english,computer,math,chemistry,physics
);
console.log('totalmarks:',totalMarks);



let calculatePercentage = function(total){
    let percentage = (total/500)*100;
    return percentage;
}

let percentage = calculatePercentage(totalMarks);
console.log('Percentage' + percentage + '%');


function calculateGrade(percentage) {
    if(percentage >=90){
        return 'A+';
    }
    else if (percentage >=80){
        return 'A';
    }
    else if (percentage >=70){
        return 'B';
    }
    else if (percentage >=60){
        return 'C';
    }
    else if (percentage >=50){
        return 'D';
    }
    else{
        return 'Fail';
    }
}

let grade = calculateGrade(percentage)
console.log('Grade:' + grade);


let checkResult = function(percentage){
    if (percentage >=50){
        return 'Pass';
    }
    else{
        return 'Fail';
    }
}


let result = checkResult(percentage)
console.log('Result'+result);



function validateMarks (marks,subject) {
    if(marks < 0 || marks > 100 || isNaN(marks)){
        alert(subject + 'marks are invalid!')
        return false ;
    }
    else{
        return true;
    }
}


let validEnglish = validateMarks(english,'English');
let validMath = validateMarks(math,'Math');
let validComputer = validateMarks(computer,'Computer');
let validChemistry = validateMarks(chemistry,'Chemistry');
let validPhysics = validateMarks(physics,'Physics');


function displayResult () {
    console.log('Student Name'+ studentName);
      console.log("English: " + english);
    console.log("Math: " + math);
    console.log("Computer: " + computer);
    console.log("Physics: " + physics);
    console.log("Chemistry: " + chemistry);

    console.log("Total Marks: " + totalMarks + " / 500");

    console.log("Percentage: " + percentage + "%");

    console.log("Grade: " + grade);

    console.log("Result: " + result);
    
}

if (validEnglish && validMath && validComputer && validPhysics && validChemistry) {

    displayResult();

}
else {

    console.log("Result cannot be displayed because marks are invalid.");

}




