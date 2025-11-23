// This file handles the logic for fetching and displaying the case studies from the JSON file.

document.addEventListener('DOMContentLoaded', () => {
    fetch('data/case-studies.json')
        .then(response => response.json())
        .then(data => displayCaseStudies(data))
        .catch(error => console.error('Error fetching case studies:', error));
});

function displayCaseStudies(caseStudies) {
    const container = document.getElementById('case-studies-container');
    caseStudies.forEach(study => {
        const studyElement = createCaseStudyElement(study);
        container.appendChild(studyElement);
    });
}

function createCaseStudyElement(study) {
    const studyDiv = document.createElement('div');
    studyDiv.classList.add('case-study');

    const title = document.createElement('h3');
    title.textContent = study.title;
    studyDiv.appendChild(title);

    const description = document.createElement('p');
    description.textContent = study.description;
    studyDiv.appendChild(description);

    const image = document.createElement('img');
    image.src = study.image;
    image.alt = study.title;
    studyDiv.appendChild(image);

    return studyDiv;
}