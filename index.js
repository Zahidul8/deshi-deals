document.getElementById('product-container')
.addEventListener('click', function(event) {
    if (event.target.className.includes('cart-btn')) {
      const cartButton = event.target;
      const image = cartButton.parentNode.children[0].children[0].src;;
      const productTitle = cartButton.parentNode.children[1].children[1].innerText;
      const productPrice = Number(cartButton.parentNode.children[1].children[2].children[0].innerText);
      let totalPrice = Number(document.getElementById('total-price').innerText);
     
      totalPrice += productPrice;
      document.getElementById('total-price').innerText = totalPrice;

      const parentContainer = document.getElementById('cart-container');
      const element = document.createElement('div');
      element.innerHTML = `<div class="rounded-[13px] py-[10px] px-[16px] bg-[rgba(17,17,17,0.05)] flex justify-between items-center mb-[16px]">
                        <img class="w-[80px]" src="${image}" alt="">

                        <div>
                            <h1 class="text-[20px] dark-1 font-semibold">${productTitle}</h1>
                            <p class="dark-2">${productPrice} TK</p>
                        </div>

                    </div>`;

    parentContainer.appendChild(element);
  

    }


    
})

document.getElementById('clear-btn')
.addEventListener('click', function() {
        document.getElementById('total-price').innerText = '0.00';
      document.getElementById('cart-container').innerHTML = "";

})


