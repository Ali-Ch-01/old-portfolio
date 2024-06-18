

    var tabLinks = document.getElementsByClassName('tab-links');
    var tabContents = document.getElementsByClassName('tab-contents');

    function opentab(tabname)
    {
        for(tabLink of tabLinks)
        {
            tabLink.classList.remove('active-link');
        }

        for(tabContent of tabContents)
        {
            tabContent.classList.remove('active-tab');
        }

        event.currentTarget.classList.add('active-link');
        document.getElementById(tabname).classList.add('active-tab');
    }

    var Sidemenu = document.getElementById('sidemenu');
    

    function openmenu()
    {
        Sidemenu.style.right = '0';
    
    }

    function closemenu()
    {
        Sidemenu.style.right = '-200px';
    
    }



  const scriptURL = 'https://script.google.com/macros/s/AKfycbztDT6VMkc6O5Ho9gapmgeWQng-SJqCe7ngVDQKEAF1FvxzyMkuqpEL4pz0KdtDCf-M/exec'
  const form = document.forms['submit-to-google-sheet']

  const Status = document.getElementById("status")

  form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
      .then( response => {
        Status.innerHTML = "Message Sent Successfully"
        setTimeout(function(){
            Status.innerHTML = ""
        
        },500)
        form.reset()
        

       } )
      .catch(error => console.error('Error!', error.message))
  })




