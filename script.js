document.addEventListener('DOMContentLoaded', () => {
    const content = document.querySelector('#content-wrapper');

    const dialog = (function (){
        const htmlReference = document.querySelector('dialog');
        const form =  htmlReference.querySelector('form');
        let player1Name, player2Name;

        form.addEventListener('submit', (evt) => {
            evt.preventDefault();

            const input1 = form.querySelector('#player1');
            player1Name = input1.value;
            input1.value = '';

            const input2 = form.querySelector('#player2');
            player2Name = input2.value;
            input2.value = '';

            hide();
            content.style.display = 'flex';
        });

        const show = () => htmlReference.showModal();
        const hide = () => htmlReference.close();
        const getP1Name = () => player1Name;
        const getP2Name = () => player2Name;

        return {show, hide, getP1Name, getP2Name};
    })();

    
    
    // content.style.display = 'none';
    // dialog.show();
});