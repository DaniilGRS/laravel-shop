function showCart(cart) {
   $('#cart-modal .modal-body').html(cart);
   $('#cart-modal').modal();
   let cartQty = $('#modal-cart-qty').text() ? $('#modal-cart-qty').text() : 0;
   $('.mini-cart-qty').text(cartQty);

   if (cartQty) {
      $('#cart-modal .modal-footer button.btn-cart').removeClass('d-none');
   } else {
      $('#cart-modal .modal-footer button.btn-cart').addClass('d-none');
   }
}

function clearCart(action) {
   $.ajax({
      url: action,
      type: 'get',
      success: function (result) {
         let now_location = document.location.pathname;
         if (now_location == 'cart/checkout') {
            location = '/cart/checkout';
         } else {
            showCart(result);
         }
      },
      error: function () {
         alert('Error');
      }
   });
}

function getCart(action) {
   $.ajax({
      url: action,
      type: 'get',
      success: function (result) {
         showCart(result);
      },
      error: function () {
         alert('Error');
      }
   });
}

$(function() {

   // Cart
   $('.addtocart').on('submit', function() {
      // console.log($(this).serialize());
      // console.log($(this).attr('action'));
      let form = $(this);

      $.ajax({
         url: form.attr('action'),
         data: form.serialize(),
         type: 'post',
         success: function (result) {
            // console.log(result);
            showCart(result);
         },
         error: function (msg) {
            alert('Error!');
            console.log(msg.responseJSON);
            form[0].reset();
         }
      });
      return false;
   });

   $('#cart-modal .modal-body').on('click', '.del-item', function() {
      $.ajax({
         url: $(this).data('action'),
         type: 'get',
         success: function (result) {
            let now_location = document.location.pathname;
            if (now_location == 'cart/checkout') {
               location = '/cart/checkout';
            } else {
               showCart(result);
            }
         },
         error: function (msg) {
            alert('Error!');
         }
      });
   });

});

function normalizeQty(input) {
    let value = input.value;

    if(value === "") {
        return;
    }

    value = value.replace(/^0+/, "");

    let num = parseInt(value, 10);
    if (isNaN(num) || num <= 0) {
        input.value = 1;
    } else {
        input.value = num
    }
}
