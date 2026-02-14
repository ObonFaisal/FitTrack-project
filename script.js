const workOutActivation = document.querySelectorAll(".workout-activation");


let isStreakUpdated = false;
let isWorkoutCountUpdated = false;
let workoutCompletion = false;


    



workOutActivation.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const statStreakEl = document.querySelector(".stat-streak");
    const statWorkoutEl = document.querySelector(".stat-workout");
    const statCaloryEl = document.querySelector(".stat-calory");
    const statWorkoutCompletionEl = document.querySelector(".count");



    
    
    // const statCountPEl = document.querySelector("count-p");
    
    let statStreakVal = parseInt(statStreakEl.textContent, 10);
    let statWorkoutVal = parseInt(statWorkoutEl.textContent, 10);
    let statCaloryVal = parseInt(statCaloryEl.textContent, 10);
    let statWorkoutCompletionVal = parseInt(statWorkoutCompletionEl.textContent, 10);
 
    
    // Update streak
    if (isStreakUpdated === false) {
      statStreakEl.textContent = ++statStreakVal;
      isStreakUpdated = true;
    }
    
    // Update calory
    const caloryVal = event.target.getAttribute('data-workout');
    const calory = parseInt(caloryVal, 10);
    
    const addStatCalory = statCaloryVal + calory;
    
    statCaloryEl.textContent = addStatCalory;
    
    // Update workout count
    if (isWorkoutCountUpdated === false) {
      statWorkoutEl.textContent = ++statWorkoutVal;
    }
    
    // Update completion count
    if (workoutCompletion === false) {
      statWorkoutCompletionEl.textContent = ++statWorkoutCompletionVal;
    }
    

  });
});
