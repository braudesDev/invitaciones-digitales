import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-padres-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './padres-section.component.html',
  styleUrls: ['./padres-section.component.css'],
})
export class PadresSectionComponent implements OnInit {
  @Input() data: any;
  @Input() tipoEvento: string = 'boda';

  ngOnInit() {
    console.log('🔍 DATOS RECIBIDOS EN PADRES-SECTION:');
    console.log('  data completo:', this.data);
    console.log('  tipoEvento:', this.tipoEvento);
    console.log('  padres:', this.data?.padres);
    console.log('  madreNoviaFallecida:', this.data?.madreNoviaFallecida);
    console.log('  padreNoviaFallecido:', this.data?.padreNoviaFallecido);
    console.log('  madreNovioFallecida:', this.data?.madreNovioFallecida);
    console.log('  padreNovioFallecido:', this.data?.padreNovioFallecido);

    if (this.data?.padres) {
      console.log(
        '  ⚠️ Los datos están anidados en "padres":',
        this.data.padres,
      );
      console.log(
        '  madreNoviaFallecida en padres:',
        this.data.padres.madreNoviaFallecida,
      );
    }
  }

  private get tipoNormalizado(): string {
    return (this.tipoEvento || this.data?.tipo || 'boda').toLowerCase();
  }

  getTituloSeccionPadres(): string {
    if (this.data?.titulo && this.data.titulo.trim() !== '') {
      return this.data.titulo;
    }

    switch (this.tipoNormalizado) {
      case 'xv':
        return 'Con la bendición de mis padres';
      case 'cumpleaños':
        return 'Con el cariño de mis padres';
      case 'graduacion':
        return 'Con el apoyo de mis padres';
      case 'otro':
        return 'Con el cariño de nuestros padres';
      default:
        return 'Con la bendición de nuestros padres';
    }
  }

  getTituloTarjetaUno(): string {
    const festejada = this.data?.novia;
    switch (this.tipoNormalizado) {
      case 'xv':
        return festejada ? `Padres de ${festejada}` : 'Mis Padres';
      case 'cumpleaños':
      case 'graduacion':
      case 'otro':
        return festejada ? `Padres de ${festejada}` : 'Padres';
      default:
        return `Padres de ${festejada || 'la Novia'}`;
    }
  }

  getTituloTarjetaDos(): string {
    const festejado = this.data?.novio;
    switch (this.tipoNormalizado) {
      case 'xv':
      case 'cumpleaños':
      case 'graduacion':
      case 'otro':
        return festejado ? `Padres de ${festejado}` : 'Padres / Familia';
      default:
        return `Padres de ${festejado || 'el Novio'}`;
    }
  }

  isFallecido(nombre: string, fallecido: boolean): boolean {
    return !!nombre && !!fallecido;
  }
}
