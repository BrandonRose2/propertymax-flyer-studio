// Update preview when inputs change
const inputs = [
    'property-address', 'property-price', 'property-beds', 'property-baths',
    'property-sqft', 'property-description', 'agent-name', 'agent-phone',
    'agent-email'
];

inputs.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
        element.addEventListener('input', updatePreview);
        element.addEventListener('change', updatePreview);
    }
});

document.getElementById('flyer-color')?.addEventListener('change', updateColors);

function updatePreview() {
    // Property Info
    document.getElementById('preview-address').textContent =
        document.getElementById('property-address').value || '123 Main St, City, State';

    document.getElementById('preview-price').textContent =
        document.getElementById('property-price').value || '$500,000';

    document.getElementById('preview-beds').textContent =
        document.getElementById('property-beds').value || '3';

    document.getElementById('preview-baths').textContent =
        document.getElementById('property-baths').value || '2';

    document.getElementById('preview-sqft').textContent =
        document.getElementById('property-sqft').value || '2,500';

    document.getElementById('preview-description').textContent =
        document.getElementById('property-description').value || 'Enter property description here...';

    // Agent Info
    document.getElementById('preview-agent-name').textContent =
        document.getElementById('agent-name').value || 'Your Name';

    document.getElementById('preview-agent-phone').textContent =
        document.getElementById('agent-phone').value || '(555) 123-4567';

    document.getElementById('preview-agent-email').textContent =
        document.getElementById('agent-email').value || 'agent@realestate.com';
}

function updateColors() {
    const color = document.getElementById('flyer-color').value;
    const flyer = document.getElementById('flyer-preview');

    // Update CSS custom properties or inline styles
    flyer.style.setProperty('--accent-color', color);

    // Update header background (gradient simplified to color)
    const header = flyer.querySelector('.flyer-header');
    if (header) {
        header.style.background = color;
    }

    // Update accent elements
    const details = flyer.querySelectorAll('.detail-box');
    details.forEach(detail => {
        detail.style.borderLeftColor = color;
    });

    const descBox = flyer.querySelector('.description-box h3');
    if (descBox) {
        descBox.style.color = color;
    }

    const footer = flyer.querySelector('.flyer-footer');
    if (footer) {
        footer.style.borderTopColor = color;
    }

    const contactCall = flyer.querySelector('.contact-call');
    if (contactCall) {
        contactCall.style.color = color;
    }
}

function downloadFlyer() {
    const element = document.getElementById('flyer-preview');
    const opt = {
        margin: 10,
        filename: 'property-flyer.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'letter' }
    };

    // Check if html2pdf is available, if not use alternative
    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(element).save();
    } else {
        // Fallback to print
        alert('PDF export requires html2pdf library. Using print dialog instead.');
        printFlyer();
    }
}

function printFlyer() {
    const printWindow = window.open('', '', 'width=800,height=600');
    const element = document.getElementById('flyer-preview');

    printWindow.document.write('<html><head>');
    printWindow.document.write('<link rel="stylesheet" href="styles.css">');
    printWindow.document.write('</head><body>');
    printWindow.document.write(element.innerHTML);
    printWindow.document.write('</body></html>');

    printWindow.document.close();

    setTimeout(() => {
        printWindow.print();
    }, 250);
}

// Initialize preview on load
window.addEventListener('load', () => {
    updatePreview();
    updateColors();
});
