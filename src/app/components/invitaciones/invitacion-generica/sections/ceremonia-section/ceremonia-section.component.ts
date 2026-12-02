import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon } from '@ng-icons/core';

@Component({
  selector: 'app-ceremonia-section',
  standalone: true,
  imports: [CommonModule, NgIcon],
  templateUrl: './ceremonia-section.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./ceremonia-section.component.css'],
})
export class CeremoniaSectionComponent {
  @Input() data: any; // Datos de la ceremonia
  @Input() recepcionData: any; // Datos de la recepción
  @Input() fechaEvento: any;
  @Input() tipoEvento: string = 'boda'; // Tipo de evento para adaptar redacción

  private get tipoNormalizado(): string {
    return (this.tipoEvento || this.data?.tipo || 'boda').toLowerCase();
  }

  getTituloSeccionCeremonia(): string {
    switch (this.tipoNormalizado) {
      case 'xv':
        return 'La Celebración Comienza Aquí';
      case 'cumpleaños':
        return 'Nos Vemos en el Festejo';
      case 'graduacion':
        return 'Un Paso Más en Mi Camino';
      case 'otro':
        return 'Lugar del Evento';
      default:
        return 'Donde Comienza Nuestra Historia';
    }
  }

  getTituloTarjetaCeremonia(): string {
    switch (this.tipoNormalizado) {
      case 'xv':
        return 'Ceremonia de Acción de Gracias';
      case 'cumpleaños':
        return 'Ceremonia / Evento Principal';
      case 'graduacion':
        return 'Ceremonia de Graduación';
      case 'otro':
        return 'Ceremonia / Encuentro';
      default:
        return 'Ceremonia Religiosa';
    }
  }

  encodeURIComponent(text: string): string {
    return encodeURIComponent(text);
  }
}
