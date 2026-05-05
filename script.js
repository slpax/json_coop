let appliedList = JSON.parse(localStorage.getItem('myApplications')) || [];

function toggleApplied(companyName) {
    const index = appliedList.indexOf(companyName);


    if (index > -1) {
        appliedList.splice(index , 1);
    }
    else {
        appliedList.push(companyName);
    }


    localStorage.setItem(`myApplications`, JSON.stringify(appliedList));


    renderCards(companies);

};