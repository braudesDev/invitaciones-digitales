import {
  Component,
  Input,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ChangeDetectionStrategy,
} from '@angular/core';

import Swiper from 'swiper';
import { Pagination, EffectCreative, Autoplay } from 'swiper/modules';
import {
  PadrinoAsignado,
  ROLES_PADrinos,
  TipoRolPadrino,
} from '../../../../../models/padrino.model';
import { NgIcon } from '@ng-icons/core';

@Component({
  selector: 'app-padrinos-section',
  standalone: true,
  imports: [NgIcon],
  templateUrl: './padrinos-section.component.html',
  styleUrls: ['./padrinos-section.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PadrinosSectionComponent implements AfterViewInit, OnDestroy {
  // 👇 CAMBIAR DE string[] a PadrinoAsignado[]
  @Input() data: PadrinoAsignado[] = [];
  @Input() titulo: string = '';
  @Input() tipoEvento: string = 'boda';
  @Input() fontFamily: string = "'Playfair Display', Georgia, serif";

  private swiperInstance: any;

  constructor(private el: ElementRef) {}

  // 👇 GETTER: Agrupar padrinos por rol
  get padrinosAgrupados(): {
    rol: string;
    nombres: string[];
    icon: string;
    description: string;
  }[] {
    if (!this.data || this.data.length === 0) {
      return [];
    }

    const grupos = this.data.reduce(
      (acc, padrino) => {
        if (!padrino || !padrino.nombre) {
          return acc;
        }

        const rolId = padrino.rol || 'personalizado';
        const rolInfo = ROLES_PADrinos[rolId as TipoRolPadrino];

        if (!acc[rolId]) {
          acc[rolId] = {
            nombres: [],
            icon: rolInfo?.icon || '⭐',
            nombreRol: rolInfo?.nombre || rolId,
            descripcion: rolInfo?.descripcion || 'Rol personalizado',
          };
        }
        acc[rolId].nombres.push(padrino.nombre);
        return acc;
      },
      {} as {
        [key: string]: {
          nombres: string[];
          icon: string;
          nombreRol: string;
          descripcion: string;
        };
      },
    );

    return Object.entries(grupos).map(([rolId, data]) => ({
      rol: data.nombreRol,
      nombres: data.nombres,
      icon: data.icon,
      description: data.descripcion,
    }));
  }

  // 👇 GETTER: Verificar si hay padrinos
  get tienePadrinos(): boolean {
    return this.data && this.data.length > 0;
  }

  // padrinos-section.component.ts

  ngAfterViewInit(): void {
    if (this.tienePadrinos) {
      setTimeout(() => this.inicializarSwiper(), 100);
    } else {
    }
  }

  ngOnDestroy(): void {
    if (this.swiperInstance) {
      this.swiperInstance.destroy(true, true);
    }
  }

  inicializarSwiper(): void {
    Swiper.use([Pagination, EffectCreative, Autoplay]);

    const efectoSeleccionado: number = 1;

    let creativeEffect: any;

    switch (efectoSeleccionado) {
      case 1:
        creativeEffect = {
          prev: { shadow: false, translate: [0, 0, -400] },
          next: { translate: ['100%', 0, 0] },
        };
        break;
      case 2:
        creativeEffect = {
          prev: { shadow: false, translate: ['-120%', 0, -500] },
          next: { shadow: false, translate: ['120%', 0, -500] },
        };
        break;
      case 3:
        creativeEffect = {
          prev: { shadow: false, translate: ['-20%', 0, -1] },
          next: { translate: ['100%', 0, 0] },
        };
        break;
      case 4:
        creativeEffect = {
          prev: { shadow: false, translate: [0, 0, -800], rotate: [180, 0, 0] },
          next: {
            shadow: false,
            translate: [0, 0, -800],
            rotate: [-180, 0, 0],
          },
        };
        break;
      case 5:
        creativeEffect = {
          prev: {
            shadow: false,
            translate: ['-125%', 0, -800],
            rotate: [0, 0, -90],
          },
          next: {
            shadow: false,
            translate: ['125%', 0, -800],
            rotate: [0, 0, 90],
          },
        };
        break;
      case 6:
        creativeEffect = {
          prev: {
            shadow: false,
            origin: 'left center',
            translate: ['-5%', 0, -200],
            rotate: [0, 100, 0],
          },
          next: {
            origin: 'right center',
            translate: ['5%', 0, -200],
            rotate: [0, -100, 0],
          },
        };
        break;
      default:
        creativeEffect = {
          prev: { shadow: false, translate: [0, 0, -400] },
          next: { translate: ['100%', 0, 0] },
        };
    }

    const progressCircle = document.querySelector('.autoplay-progress svg');
    const progressContent = document.querySelector('.autoplay-progress span');

    this.swiperInstance = new Swiper('.padrinos-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      grabCursor: true,
      effect: 'creative',
      creativeEffect: creativeEffect,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
        renderBullet: function (index: number, className: string) {
          return '<span class="' + className + '">' + (index + 1) + '</span>';
        },
      },
      on: {
        autoplayTimeLeft(s: any, time: number, progress: number) {
          // ✅ Asegurar que progress esté entre 0 y 1
          const normalizedProgress = Math.max(0, Math.min(1, progress));

          if (progressCircle) {
            (progressCircle as HTMLElement).style.setProperty(
              '--progress',
              String(1 - normalizedProgress),
            );
          }
          if (progressContent) {
            // ✅ Asegurar que el tiempo no sea negativo
            const seconds = Math.ceil(Math.max(0, time / 1000));
            progressContent.textContent = `${seconds}s`;
          }
        },
      },
      breakpoints: {
        480: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 1,
          spaceBetween: 30,
        },
      },
    });
  }

  private get tipoNormalizado(): string {
    return (this.tipoEvento || 'boda').toLowerCase();
  }

  get tituloEfectivo(): string {
    if (this.titulo && this.titulo.trim() !== '') {
      return this.titulo.trim();
    }

    switch (this.tipoNormalizado) {
      case 'xv':
        return 'Mis Padrinos';
      case 'cumpleaños':
      case 'graduacion':
        return 'Padrinos de Honor';
      case 'otro':
        return 'Padrinos y Acompañantes';
      default:
        return 'Nuestros Padrinos';
    }
  }
}
