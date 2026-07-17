


        document.querySelectorAll('.faq-question-trigger').forEach(trigger => {
            trigger.addEventListener('click', function() {
                const parentItem = this.parentElement;
                const answerPanel = parentItem.querySelector('.faq-answer-panel');
                
                // Check if already active
                const isActive = parentItem.classList.contains('active');
                
                // First close all other open sections
                document.querySelectorAll('.faq-accordion-item').forEach(item => {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer-panel').style.maxHeight = null;
                });
                
                // If it wasn't active, open it now dynamically calculating the real height
                if (!isActive) {
                    parentItem.classList.add('active');
                    answerPanel.style.maxHeight = answerPanel.scrollHeight + "px";
                }
            });
        });

