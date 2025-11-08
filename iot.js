document.addEventListener('DOMContentLoaded', function () {

    console.log('Smart Dustbin Monitoring System UI Loaded');


    setTimeout(function () {

        const statusItems = document.querySelectorAll('.dustbin-item');
        if (statusItems.length > 0) {
            statusItems[1].querySelector('.status-dot').className = 'status-dot status-full';
            statusItems[1].innerHTML += '<div class="alert-badge">FULL</div>';
        }
    }, 3000);
});