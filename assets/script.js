let areas = {
    a: null,
    b: null,
    c: null
}

let draggendItem = null;

document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('dragstart', dragStart);
    item.addEventListener('dragend', dragEnd);
});

document.querySelectorAll('.area').forEach(area => {
    area.addEventListener('dragover', dragOver);
    area.addEventListener('dragleave', dragLeave);
    area.addEventListener('drop', drop);
});

item.addEventListener('touchstart', touchStart);
item.addEventListener('touchend', touchEnd);
item.addEventListener('touchmove', touchMove);

document.querySelector('.neutralArea').addEventListener('dragover', dragOverNeutral);
document.querySelector('.neutralArea').addEventListener('dragleave', dragLeaveNeutral);
document.querySelector('.neutralArea').addEventListener('drop', dropNeutral);


// Functions Item
function dragStart(e) {
    e.currentTarget.classList.add('dragging');
}

function dragEnd(e) {
    e.currentTarget.classList.remove('dragging');
}

// Functions Area

function dragOver(e) {
     if (e.currentTarget.querySelector('.item') === null) {
        e.preventDefault();
        e.currentTarget.classList.add('hover');
    }
}
    

function dragLeave(e) {
    e.currentTarget.classList.remove('hover');
}

function drop(e) {
    e.currentTarget.classList.remove('hover');

    const dragItem = document.querySelector('.item.dragging');
    if (e.currentTarget.querySelector('.item') === null) {
        e.currentTarget.appendChild(dragItem);
        updateAreas();
    }
}

// Functions Neutral Area
function dragOverNeutral(e) {
    e.preventDefault();
    e.currentTarget.classList.add('hover');
}

function dragLeaveNeutral(e) {
    e.currentTarget.classList.remove('hover');
}

function dropNeutral(e) { 
    e.currentTarget.classList.remove('hover');
    let dragItem = document.querySelector('.item.dragging');
    e.currentTarget.appendChild(dragItem);
    updateAreas();
}

// Logic Functions 

function updateAreas() {
    document.querySelectorAll('.area').forEach(area => {
        let areaName = area.getAttribute('data-name');
        if (area.querySelector('.item') !== null) {
            areas[areaName] = area.querySelector('.item').innerHTML;
        } else {
            areas[areaName] = null;
        }
    });

    if (areas.a === '1' && areas.b === '2' && areas.c === '3') {
        document.querySelector('.areas').classList.add('correct');
    } else {
        document.querySelector('.areas').classList.remove('correct');
    }
}

// Functions Mobile
function touchStart(e) {
    e.preventDefault();
    draggendItem = e.currentTarget;
    draggendItem.classList.add('dragging');
}

function touchEnd(e) {
    if (!draggendItem) return;

    let touch = e.changedTouches[0];
    let dropTarget = document.elementFromPoint(touch.pageX, touch.pageY);

    draggendItem.classList.remove('dragging');
    draggendItem.style = '';

    document.querySelectorAll('.area, .neutralArea').forEach(area => {
        area.classList.remove('hover');
    });

    if (dropTarget) {
          const targetArea = dropTarget.closest('.area, .neutralArea');


        if (targetArea) {
            if (targetArea.classList.contains('area')) {
                if (targetArea.querySelector('.item') === null) {
                    targetArea.appendChild(draggendItem);
                }
            } else if (targetArea.classList.contains('neutralArea')) {
                targetArea.appendChild(draggendItem);
            }
        }
    }

    draggendItem = null;
    updateAreas();
}


function touchMove(e) {
    e.preventDefault();
    let touch = e.touches[0];
    draggendItem.style.position = 'absolute';
    draggendItem.style.left = `${touch.pageX - (draggendItem.offsetWidth / 2)}px`;
    draggendItem.style.top = `${touch.pageY - (draggendItem.offsetHeight / 2)}px`;

    let dropTarget = document.elementFromPoint(touch.pageX, touch.pageY);

    document.querySelectorAll('.area, .neutralArea').forEach(area => {
        area.classList.remove('hover');
    });

    if (dropTarget && (dropTarget.classList.contains('area') || dropTarget.classList.contains('neutralArea'))) {
        dropTarget.classList.add('hover');
    }
}
