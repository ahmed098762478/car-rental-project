import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Vehicle {
  id: number;
  name: string;
  model: string;
  price: number;
  image: string;
  features: string[];
  type: string;
  transmission: string;
  fuel: string;
  seats: number;
  available: boolean;
}

@Component({
  selector: 'app-website',
  imports: [RouterLink, CommonModule],
  templateUrl: './website.component.html',
  styleUrl: './website.component.css'
})
export class WebsiteComponent {
  readonly vehicles: Vehicle[] = [
    {
      id: 1,
      name: 'Genesis G80',
      model: '2025',
      price: 84,
      image: 'assets/cars/sedan/premium-sedan.png',
      features: ['Confort premium', 'GPS integre', 'Climatisation'],
      type: 'Sedan',
      transmission: 'Automatique',
      fuel: 'Essence',
      seats: 5,
      available: true
    },
    {
      id: 2,
      name: 'Hyundai Sonata',
      model: '2024',
      price: 59,
      image: 'assets/cars/sedan/premium-sedan.png',
      features: ['Bluetooth', 'Camera recul', 'Coffre spacieux'],
      type: 'Sedan',
      transmission: 'Automatique',
      fuel: 'Hybride',
      seats: 5,
      available: true
    },
    {
      id: 3,
      name: 'Volvo XC90',
      model: '2025',
      price: 96,
      image: 'assets/cars/suv/family-suv.png',
      features: ['7 places', 'Mode neige', 'Grand coffre'],
      type: 'SUV',
      transmission: 'Automatique',
      fuel: 'Diesel',
      seats: 7,
      available: true
    },
    {
      id: 4,
      name: 'Skoda Kodiaq',
      model: '2024',
      price: 72,
      image: 'assets/cars/suv/family-suv.png',
      features: ['Ideal famille', 'Aide parking', 'USB-C'],
      type: 'SUV',
      transmission: 'Automatique',
      fuel: 'Essence',
      seats: 7,
      available: false
    },
    {
      id: 5,
      name: 'Tesla Model Y',
      model: '2025',
      price: 88,
      image: 'assets/cars/electric/electric-crossover.png',
      features: ['100% electrique', 'Autonomie etendue', 'Recharge rapide'],
      type: 'Electric',
      transmission: 'Automatique',
      fuel: 'Electrique',
      seats: 5,
      available: true
    },
    {
      id: 6,
      name: 'BYD Seal U',
      model: '2025',
      price: 74,
      image: 'assets/cars/electric/electric-crossover.png',
      features: ['Silencieuse', 'Ecran intelligent', 'ADAS'],
      type: 'Electric',
      transmission: 'Automatique',
      fuel: 'Electrique',
      seats: 5,
      available: true
    },
    {
      id: 7,
      name: 'BMW 640 Cabrio',
      model: '2024',
      price: 109,
      image: 'assets/cars/convertible/sport-convertible.png',
      features: ['Toit ouvrant', 'Interieur cuir', 'Audio premium'],
      type: 'Convertible',
      transmission: 'Automatique',
      fuel: 'Essence',
      seats: 4,
      available: true
    },
    {
      id: 8,
      name: 'Mini Cooper Cabrio',
      model: '2024',
      price: 81,
      image: 'assets/cars/convertible/sport-convertible.png',
      features: ['Format urbain', 'Capote rapide', 'Mode sport'],
      type: 'Convertible',
      transmission: 'Automatique',
      fuel: 'Essence',
      seats: 4,
      available: false
    }
  ];

  selectedType = 'Tous';

  readonly serviceHighlights = [
    {
      title: 'Reservation rapide',
      description: 'Selection, confirmation et mise a disposition en quelques minutes.'
    },
    {
      title: 'Flotte recente',
      description: 'Des modeles recents, controles et prepares avant chaque depart.'
    },
    {
      title: 'Tarification claire',
      description: 'Prix journaliers visibles, sans couts caches au moment du retrait.'
    }
  ];

  get vehicleTypes(): string[] {
    return ['Tous', ...new Set(this.vehicles.map((vehicle) => vehicle.type))];
  }

  get filteredVehicles(): Vehicle[] {
    if (this.selectedType === 'Tous') {
      return this.vehicles;
    }

    return this.vehicles.filter((vehicle) => vehicle.type === this.selectedType);
  }

  get availableVehiclesCount(): number {
    return this.vehicles.filter((vehicle) => vehicle.available).length;
  }

  get featuredVehicle(): Vehicle {
    return this.vehicles[0];
  }

  setSelectedType(type: string): void {
    this.selectedType = type;
  }

  onTypeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedType = target.value;
  }

  formatPrice(price: number): string {
    return `${price} EUR/jour`;
  }

  trackByVehicleId(_: number, vehicle: Vehicle): number {
    return vehicle.id;
  }
}
