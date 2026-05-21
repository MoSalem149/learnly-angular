import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDisableAfterClick]'
})
export class DisableAfterClickDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('click')
  onClick(): void {
    // Don't activate if the button is already disabled (e.g. course is full)
    if (this.el.nativeElement.disabled) return;

    const originalText = this.el.nativeElement.textContent?.trim() || 'Register Now';
    this.renderer.setProperty(this.el.nativeElement, 'disabled', true);
    this.renderer.setProperty(this.el.nativeElement, 'textContent', 'Processing…');

    setTimeout(() => {
      this.renderer.setProperty(this.el.nativeElement, 'disabled', false);
      this.renderer.setProperty(this.el.nativeElement, 'textContent', originalText);
    }, 3000);
  }
}
