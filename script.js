// Tab navigation
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const targetSection = tab.dataset.section;

        // Update tabs
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Update content
        document.querySelectorAll('.content').forEach(c => c.classList.remove('active'));
        document.getElementById(targetSection).classList.add('active');
    });
});

// Interactive demo for void pointer basics
let demoAddress = 0x1000;

document.getElementById('assignBtn')?.addEventListener('click', () => {
    const dataType = document.getElementById('dataType').value;
    const dataValue = document.getElementById('dataValue').value;

    let formattedValue, byteSize;

    switch(dataType) {
        case 'int':
            formattedValue = parseInt(dataValue) || 0;
            byteSize = 4;
            break;
        case 'float':
            formattedValue = parseFloat(dataValue).toFixed(2) || 0.0;
            byteSize = 4;
            break;
        case 'char':
            formattedValue = dataValue.charAt(0) || 'A';
            byteSize = 1;
            break;
    }

    demoAddress += 8;
    const ptrAddress = demoAddress;

    document.getElementById('varAddress').textContent = `0x${demoAddress.toString(16).toUpperCase()}`;
    document.getElementById('varValue').textContent = formattedValue;
    document.getElementById('ptrAddress').textContent = `0x${ptrAddress.toString(16).toUpperCase()}`;

    const resultText = `
// Code equivalent:
${dataType} variable = ${formattedValue};  // At address 0x${demoAddress.toString(16).toUpperCase()}
void *ptr = &variable;  // ptr now holds 0x${demoAddress.toString(16).toUpperCase()}

// To dereference:
${dataType} value = *(${dataType}*)ptr;  // value = ${formattedValue}
    `.trim();

    document.getElementById('demoResult').textContent = resultText;
});

// Type casting visualizer
document.getElementById('castBtn')?.addEventListener('click', () => {
    const origType = document.getElementById('origType').value;
    const origValue = document.getElementById('origValue').value;
    const castType = document.getElementById('castType').value;

    const output = document.getElementById('castOutput');

    let result, warning = '';
    let isCorrect = origType === castType;

    if (isCorrect) {
        result = `✓ CORRECT CAST\n\n`;
        result += `${origType} x = ${origValue};\n`;
        result += `void *ptr = &x;\n`;
        result += `${castType} value = *(${castType}*)ptr;\n\n`;
        result += `Result: value = ${origValue}\n`;
        result += `This is safe because the types match!`;
        output.className = 'viz-output correct';
    } else {
        result = `⚠ INCORRECT CAST\n\n`;
        result += `${origType} x = ${origValue};\n`;
        result += `void *ptr = &x;\n`;
        result += `${castType} value = *(${castType}*)ptr;  // WRONG!\n\n`;
        result += `Result: UNDEFINED BEHAVIOR\n`;
        result += `The types don't match! You're interpreting the bytes of a ${origType} as a ${castType}.\n`;
        result += `This will produce garbage values or crash your program!`;
        output.className = 'viz-output incorrect';
    }

    output.textContent = result;
});

// Code practice checker
document.getElementById('checkCode')?.addEventListener('click', () => {
    const code = document.getElementById('codeInput').value;
    const feedback = document.getElementById('codeFeedback');

    // Simple check for key elements
    const hasIntCast = code.includes('int*)') && code.includes("'i'");
    const hasFloatCast = code.includes('float*)') && code.includes("'f'");
    const hasCharCast = code.includes('char*)') && code.includes("'c'");
    const hasPrintf = code.includes('printf');

    if (hasIntCast && hasFloatCast && hasCharCast && hasPrintf) {
        feedback.className = 'show correct';
        feedback.innerHTML = `
            <strong>✓ Great job!</strong><br>
            Your solution correctly casts the void pointer based on the type parameter!<br><br>
            <strong>Example solution:</strong><br>
            <pre style="margin-top: 10px; background: #f8f9fa; padding: 10px; border-radius: 4px;">
void print_value(void *ptr, char type) {
    if (type == 'i') {
        printf("%d\\n", *(int*)ptr);
    } else if (type == 'f') {
        printf("%f\\n", *(float*)ptr);
    } else if (type == 'c') {
        printf("%c\\n", *(char*)ptr);
    }
}</pre>
        `;
    } else {
        feedback.className = 'show incorrect';
        feedback.innerHTML = `
            <strong>✗ Not quite right</strong><br>
            Make sure you:
            <ul style="margin-left: 20px; margin-top: 10px;">
                <li>Cast ptr to (int*), (float*), or (char*) based on the type parameter</li>
                <li>Dereference the casted pointer</li>
                <li>Use printf to print the value</li>
                <li>Handle all three cases: 'i', 'f', 'c'</li>
            </ul>
        `;
    }
});

// Quiz functionality
document.getElementById('submitQuiz')?.addEventListener('click', () => {
    const questions = document.querySelectorAll('.question');
    let correct = 0;
    let total = questions.length;

    questions.forEach(question => {
        const correctAnswer = question.dataset.correct;
        const radioName = question.querySelector('input[type="radio"]').name;
        const selectedAnswer = document.querySelector(`input[name="${radioName}"]:checked`);

        if (selectedAnswer && selectedAnswer.value === correctAnswer) {
            correct++;
            question.classList.add('correct');
            question.classList.remove('incorrect');
        } else {
            question.classList.add('incorrect');
            question.classList.remove('correct');
        }
    });

    const result = document.getElementById('quizResult');
    const percentage = (correct / total) * 100;

    result.className = 'show ' + (percentage >= 80 ? 'pass' : 'fail');
    result.innerHTML = `
        <div>You scored ${correct} out of ${total} (${percentage.toFixed(0)}%)</div>
        <div style="margin-top: 15px; font-size: 0.9em;">
            ${percentage >= 80
                ? '🎉 Excellent! You understand void pointers!'
                : '📚 Review the material and try again!'}
        </div>
    `;

    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Initialize first demo
if (document.getElementById('assignBtn')) {
    document.getElementById('assignBtn').click();
}

// Add keyboard navigation for tabs
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const tabs = Array.from(document.querySelectorAll('.tab'));
        const activeIndex = tabs.findIndex(tab => tab.classList.contains('active'));

        let newIndex;
        if (e.key === 'ArrowLeft') {
            newIndex = activeIndex > 0 ? activeIndex - 1 : tabs.length - 1;
        } else {
            newIndex = activeIndex < tabs.length - 1 ? activeIndex + 1 : 0;
        }

        tabs[newIndex].click();
    }
});

// Add smooth scrolling for internal navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Auto-resize textarea
const codeInput = document.getElementById('codeInput');
if (codeInput) {
    codeInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
}