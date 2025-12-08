

import { Injectable } from '@angular/core';
import { Person } from './person';

const STORAGE_KEY = 'persons';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  constructor() {}

  private loadAllInternal(): Person[] {
    const json = localStorage.getItem(STORAGE_KEY);

    if (!json) {
      return [];
    }

    try {
      const data = JSON.parse(json);

      if (Array.isArray(data)) {
        return data as Person[];
      }

      return [];
    } catch (e) {
      console.error('Błąd podczas parsowania JSON z localStorage', e);
      return [];
    }
  }

  private saveAllInternal(persons: Person[]): void {
    const json = JSON.stringify(persons);
    localStorage.setItem(STORAGE_KEY, json);
  }

  getAllPersons(): Person[] {
    return this.loadAllInternal();
  }

  getPersonByIndex(index: number): Person | undefined {
    const persons = this.loadAllInternal();

    if (index < 0 || index >= persons.length) {
      return undefined;
    }

    return persons[index];
  }

  addPerson(person: Person): void {
    const persons = this.loadAllInternal();
    persons.push(person);
    this.saveAllInternal(persons);
  }

  removePersonByIndex(index: number): void {
    const persons = this.loadAllInternal();

    if (index < 0 || index >= persons.length) {

      return;
    }

    persons.splice(index, 1);
    this.saveAllInternal(persons);
  }
}
