// home banner slider 

$(document).ready(function(){
    $(".silder-banner").owlCarousel({
        items: 1,               
        loop: true,            
        autoplay: true,         
        autoplayTimeout: 4000,  
        nav: true,              
        dots: true,            
        navText: [
            '<i class="fa-solid fa-chevron-left"></i>', 
            '<i class="fa-solid fa-chevron-right"></i>'
        ], 
        smartSpeed: 1000   
    });
});

// product change function
    $(document).ready(function(){

  
        $('.thumb-box').click(function(){
            
            $('.thumb-box').removeClass('active-thumb');
           
            $(this).addClass('active-thumb');

           
            var newSrc = $(this).find('img').attr('src');
            
         
            $('#main-product-image').attr('src', newSrc);
        });


        $('#zoom-container').mousemove(function(e){
            var image = $('#main-product-image');
            var container = $(this);
            
            var offsetX = e.pageX - container.offset().left;
            var offsetY = e.pageY - container.offset().top;
            
            var width = container.width();
            var height = container.height();

            var moveX = (offsetX / width) * 100;
            var moveY = (offsetY / height) * 100;

            
            image.css({
                'transform-origin': moveX + '% ' + moveY + '%',
                'transform': 'scale(2)'
            });
        });

        $('#zoom-container').mouseleave(function(){
            $('#main-product-image').css({
                'transform-origin': 'center center',
                'transform': 'scale(1)'
            });
        });

    });

    // aos effects function

    $(document).ready(function(){
    

    AOS.init();

    var owl = $(".silder-banner");
    
    owl.owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 4000,
        nav: true,
        dots: true,
        navText: [
            '<i class="fa-solid fa-chevron-left"></i>', 
            '<i class="fa-solid fa-chevron-right"></i>'
        ],
        smartSpeed: 1000,
        
        
        onInitialized: function() {
            setTimeout(function(){
                AOS.refresh();
            }, 500);
        }
    });
});