document.addEventListener('DOMContentLoaded', () => {
    
    // --- Academic Task Planner ---
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Default student/creator task list
    let academicTasks = [
        { id: 1, text: "Review COS 106 Web Portfolio specifications", completed: false },
        { id: 2, text: "Edit video project assets for featured showreel", completed: true }
    ];

    function renderTasks() {
        if (!taskList) return;
        taskList.innerHTML = '';
        
        academicTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <span>${task.text}</span>
                <div class="task-actions">
                    <button class="btn-task btn-complete" onclick="toggleTask(${task.id})">
                        ${task.completed ? 'Undo' : 'Done'}
                    </button>
                    <button class="btn-task btn-delete" onclick="deleteTask(${task.id})">Delete</button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }

    if (addTaskBtn && taskInput) {
        addTaskBtn.addEventListener('click', () => {
            const text = taskInput.value.trim();
            if (text) {
                academicTasks.push({
                    id: Date.now(),
                    text: text,
                    completed: false
                });
                taskInput.value = '';
                renderTasks();
            }
        });

        // Allow pressing Enter key to add task
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addTaskBtn.click();
            }
        });
    }

    window.toggleTask = function(id) {
        academicTasks = academicTasks.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        renderTasks();
    };

    window.deleteTask = function(id) {
        academicTasks = academicTasks.filter(task => task.id !== id);
        renderTasks();
    };

    // Initialize planner list rendering if container is present
    renderTasks();


    // --- Contact Form Handling ---
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            // Reset previous styling & states
            formFeedback.style.display = 'none';
            formFeedback.style.backgroundColor = '';
            formFeedback.style.color = '';

            // Check if any field is empty
            if (!fullName || !email || !phone || !message) {
                showFeedback("Oops! All form fields are required.", "error");
                return;
            }

            // Email format verification
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFeedback("Please double-check your email address format.", "error");
                return;
            }

            // Phone digits-only check
            const digitsRegex = /^[0-9]+$/;
            if (!digitsRegex.test(phone)) {
                showFeedback("The phone number should contain only numeric digits.", "error");
                return;
            }

            // Success feedback
            showFeedback("Got it! Thanks for reaching out, I'll get back to you soon.", "success");
            contactForm.reset();
        });
    }

    function showFeedback(text, type) {
        if (!formFeedback) return;
        formFeedback.innerText = text;
        formFeedback.style.display = 'block';
        
        if (type === "error") {
            formFeedback.style.backgroundColor = "var(--error-bg)";
            formFeedback.style.color = "var(--error-text)";
        } else {
            formFeedback.style.backgroundColor = "var(--success-bg)";
            formFeedback.style.color = "var(--success-text)";
        }
    }
});