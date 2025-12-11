const cl = console.log;
const skillList = document.getElementById("skillList");
const skillLanguage = document.getElementById("skillLanguage");
const skillFramework = document.getElementById("skillFramework");
const skillDatabase = document.getElementById("skillDatabase");
const skillcloudPlatform = document.getElementById("skillcloudPlatform");
const skillDevop = document.getElementById("skillDevop");
const skillMobiletech = document.getElementById("skillMobiletech");
const skilltestingTool = document.getElementById("skilltestingTool");
const softSkill = document.getElementById("softSkill");
const skillbrowser = document.getElementById("skillbrowser");
const skillColor = document.getElementById("skillColor");
const skillDay = document.getElementById("skillDay");
const skillFruit = document.getElementById("skillFruit");
const skillCity = document.getElementById("skillCity");
const skillCountry = document.getElementById("skillCountry");
const skillCar = document.getElementById("skillCar");
const skillpaymentMode = document.getElementById("skillpaymentMode");
const skillRole = document.getElementById("skillRole");
const skillfileType = document.getElementById("skillfileType");
const skilltechnologies = document.getElementById("skilltechnologies");

const skillMonth = document.getElementById("skillMonth");
const skillstatusList = document.getElementById("skillstatusList");
const skilltodo = document.getElementById("skilltodo");
const skillCourse = document.getElementById("skillCourse");
const skillDesignation = document.getElementById("skillDesignation");








// 1
let skills = ['HTML 5', 'CSS 3', 'Angular', 'JS', 'TS'];

let result = `<ul class="list-group">`;
for(let i = 0; i < skills.length; i++){
	result += `<li class="list-group-item">${skills[i]}</li>`
}
result += `</ul>`;
skillList.innerHTML = result;


// 2
let languages = ['JavaScript', 'Python', 'Java', 'C#', 'Go'];
let result1 = `<ul class="list-group">`;
for(let i = 0; i < languages.length; i++){
	result1 += `<li class="list-group-item">${languages[i]}</li>`
}
result1 += `</ul>`;

skillLanguage.innerHTML = result1;
// 3
let frameworks = ['Angular', 'React', 'Vue', 'Svelte', 'Next.js'];
let result2 = `<ul class="list-group">`;
for(let i = 0; i < frameworks.length; i++){
	result2 += `<li class="list-group-item">${frameworks[i]}</li>`
}
result2 += `</ul>`;
skillFramework.innerHTML = result2
// 4
let databases = ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite', 'Firebase'];
let result3 = `<ul class="list-group">`;
for(let i = 0; i < databases.length; i++){
	result3 += `<li class="list-group-item">${databases[i]}</li>`
}
result3 += `</ul>`;
skillDatabase.innerHTML = result3;

// 5
let cloudPlatforms = ['AWS', 'Azure', 'Google Cloud', 'DigitalOcean', 'Heroku'];
let result4 = `<ul class="list-group">`;
for(let i = 0; i < cloudPlatforms.length;i++){
	result4 += `<li class="list-group-item">${cloudPlatforms[i]}</li>`
}
result4 += `</ul>`;
skillcloudPlatform.innerHTML = result4;

// 6
let devops = ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Terraform'];
let result5 = `<ul class="list-group">`;
for(let i = 0; i < devops.length; i++){
	result5 += `<li class="list-group-item">${devops[i]}</li>`
}
result5 += `</ul>`;
skillDevop.innerHTML = result5;


// 7
let mobileTech = ['Flutter', 'React Native', 'Ionic', 'Swift', 'Kotlin'];
let result6 = `<ul class="list-group">`;
for(let i = 0; i < mobileTech.length; i++){
	result6 += `<li class="list-group-item">${mobileTech[i]}</li>`
}
result6 += `</ul>`;
skillMobiletech.innerHTML = result6;
// 8
let testingTools = ['Jasmine', 'Karma', 'Jest', 'Mocha', 'Cypress'];
let result7 = `<ul class="list-group">`;
for(let i = 0; i < testingTools.length; i++){
	result7 += `<li class="list-group-item">${testingTools[i]}</li>`
}
result7 += `</ul>`;
skilltestingTool.innerHTML = result7;
// 9
let softSkills = ['Communication', 'Leadership', 'Problem Solving', 'Teamwork', 'Time Management'];
let result8 = `<ul class="list-group">`;
for(let i = 0; i < softSkills.length; i++){
	result8 += `<li class="list-group-item">${softSkills[i]}</li>`
}
result8 += `</ul>`;
softSkill.innerHTML = result8;


// 10
let browsers = ['Chrome', 'Firefox', 'Edge', 'Safari', 'Opera'];
let result9 = `<ul class="list-group">`;
for(let i = 0; i < browsers.length; i++){
	result9 += `<li class="list-group-item">${browsers[i]}</li>`
}
result9 += `</ul>`;
skillbrowser.innerHTML = result9;
// 11
let colors = ['Red', 'Blue', 'Green', 'Yellow', 'Black'];
let result10 = `<ul class="list-group">`;
for(let i = 0; i < colors.length; i++){
	result10 += `<li class="list-group-item">${colors[i]}</li>`;
}
result10 += `</ul>`;
skillColor.innerHTML = result10;
// 12
let days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
let result11 = `<ul class="list-group">`;
for(let i = 0; i < days.length; i++){
	result11 += `<li class="list-group-item">${days[i]}</li>`
}
result11 += `</ul>`;
skillDay.innerHTML = result11;


// 13
let fruits = ['Apple', 'Banana', 'Mango', 'Orange', 'Grapes'];
let result12 = `<ul class="list-group">`;
for(let i = 0; i < fruits.length; i++){
	result12 += `<li class="list-group-item">${fruits[i]}</li>`
}
result12 += `</ul>`;
skillFruit.innerHTML = result12;
cl(result12);


// 14
let cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune'];
let result13 = `<ul class="list-group">`;
for(let i = 0; i < cities.length; i++){
	result13 += `<li class="list-group-item">${cities[i]}</li>`
}
result13 += `</ul>`;
skillCity.innerHTML = result13;


// 15
let countries = ['India', 'USA', 'UK', 'Canada', 'Australia'];
let result14 = `<ul class="list-group">`;
for(let i = 0; i < countries.length; i++){
	result14 += `<li class="list-group-item">${countries[i]}</li>`
}
result14 += `</ul>`;
skillCountry.innerHTML = result14;
// 16
let cars = ['BMW', 'Audi', 'Mercedes', 'Tesla', 'Toyota'];
let result15 = `<ul class="list-group">`;
for(let i = 0; i < cars.length; i++){
	result15 += `<li class="list-group-item">${cars[i]}</li>`
}
result15 += `</ul>`;
skillCar.innerHTML = result15;
// 17
let paymentModes = ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking'];
let result16 = `<ul class="list-group">`;
for(let i = 0; i < paymentModes.length; i++){
	result16 += `<li class="list-group-item">${paymentModes[i]}</li>`
}
result16 += `</ul>`;
skillpaymentMode.innerHTML = result16;


// 18
let roles = ['Admin', 'User', 'Manager', 'HR', 'Developer'];
let result17 = `<ul class="list-group">`;
for(let i = 0; i < roles.length; i++){
	result17 += `<li class="list-group-item">${roles[i]}</li>`
}
result17 += `</ul>`;
skillRole.innerHTML = result17;



// 19
let fileTypes = ['PDF', 'DOCX', 'XLSX', 'PNG', 'JPG'];

let result18 = `<ul class="list-group">`;
for(let i = 0; i < fileTypes.length; i++){
	result18 += `<li class="list-group-item">${fileTypes[i]}</li>`
}
result18 += `</ul>`;
skillfileType.innerHTML = result18;
// 20
let technologies = ['NodeJS', 'Express', 'GraphQL', 'Redis', 'RabbitMQ'];
let result19 = `<ul class="list-group">`;
for(let i = 0; i < technologies.length; i++){
	result19 += `<li class="list-group-item">${technologies[i]}</li>`;
	
}
result19 += `<ul>`;
skilltechnologies.innerHTML = result19;
// 21
let months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
let result20 = `<ul class="list-group">`;
for(let i = 0; i < months.length; i++){
	result20 += `<li class="list-group-item">${months[i]}</li>`
}
result20 += `</ul>`;
skillMonth.innerHTML = result20;

// 22
let statusList = ['Active', 'Inactive', 'Pending', 'Approved', 'Rejected'];
let result21 = `<ul class="list-group">`;
for(let i = 0; i < statusList.length; i++){
result21 += `<li class="list-group-item">${statusList[i]}</li>`;
}
result21 += `</ul>`;
skillstatusList.innerHTML = result21;

// 23
let todos = ['Buy milk', 'Pay bills', 'Finish project', 'Go to gym', 'Clean room'];
let result22 = `<ul class="list-group">`;
for(let i = 0; i < todos.length; i++){
	result22 += `<li class="list-group-item">${todos[i]}</li>`
}
result22 += `</ul>`;
skilltodo.innerHTML = result22;

// 24
let courses = ['BCA', 'MCA', 'B.Tech', 'M.Tech', 'B.Sc IT'];
let result23 = `<ul class="list-group">`;
for(let i = 0; i < courses.length; i++){
	result23 += `<li class="list-group-item">${courses[i]}</li>`;
}
result23 += `</ul>`;
skillCourse.innerHTML = result23;
// 25
let designations = ['Intern', 'Junior Developer', 'Senior Developer', 'Team Lead', 'Project Manager'];
let result24 = `<ul class="list-group">`;
for(let i = 0; i < designations.length; i++){
	result24 += `<li class="list-group-item">${designations[i]}</li>`
}

result24 += `</ul>`;
skillDesignation.innerHTML = result24;