<template>
  <div data-lightbox-modal class="lightbox-modal">
    <div data-lightbox-content class="lightbox-content">
      <div class="image-wrapper">
        <img data-lightbox-img src="" alt="">
      </div>
    </div>
    <button type="button" data-lightbox-control="close" class="modal_close">Close</button>
    <div class="modal_lightbox_pag">
      <button type="button" data-lightbox-control="prev">Prev</button>
      <span data-lightbox-control="current">01</span>
      <span>/</span>
      <span data-lightbox-control="total">00</span>
      <button type="button" data-lightbox-control="next">Next</button>
    </div>
    <div class="progress-wrapper">
      <div data-lightbox-control="progress" class="progress" />
    </div>
  </div>
</template>

<style scoped>
.progress{background-color:#fff;height:100%;width:calc(var(--progress, 0)*1%)}
.progress-wrapper{--progress:0;align-items:flex-start;background-color:#ffffff40;bottom:2.5rem;display:flex;height:.125rem;position:absolute;right:5rem;width:10rem;z-index:10}
@media (max-width:1023px){.progress-wrapper{bottom:.5rem;right:50%;transform:translate(50%);width:75%}}
.modal_lightbox_pag{align-items:center;bottom:2rem;color:#fff;display:flex;justify-content:space-between;left:50%;position:absolute;transform:translate(-50%);width:20rem;z-index:10}
@media (max-width:1023px){.modal_lightbox_pag{width:calc(100% - 4rem)}}
.modal_close{align-items:center;background-color:var(--c-pure-black);border:1px solid #fff;border-radius:50%;color:var(--c-pure-white);display:flex;font-size:1rem;height:4rem;justify-content:center;position:absolute;right:1rem;top:1rem;width:4rem;z-index:10}
@media (max-width:1023px){.modal_close{font-size:.5rem;height:2rem;width:2rem}}
.image-wrapper img{flex:none;height:auto;max-height:100%;max-width:100%;width:auto}
.image-wrapper{align-items:center;display:flex;flex-flow:column;height:100%;justify-content:center;padding:1rem 0;position:relative;width:calc(100% - 27rem)}
@media (max-width:1023px){.image-wrapper{width:calc(100% - 2rem)}}
.lightbox-content{display:flex;height:100%;justify-content:center;width:100%}
.lightbox-modal{background-color:#000;display:none;height:100dvh;left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:1000}
</style>
