package com.example.lab13.person;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/persons")
@CrossOrigin(origins = "http://localhost:5374")
public class PersonController {

    private final PersonRepository personRepository;

    public PersonController(PersonRepository personRepository) {
        this.personRepository = personRepository;
    }

    // GET /api/persons  -> lista wszystkich osób
    @GetMapping
    public List<Person> getAllPersons() {
        return personRepository.findAll();
    }

    // GET /api/persons/{id}  -> pojedyncza osoba albo 404
    @GetMapping("/{id}")
    public ResponseEntity<Person> getPersonById(@PathVariable Long id) {
        Optional<Person> personOpt = personRepository.findById(id);
        return personOpt
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // POST /api/persons  -> dodanie nowej osoby (zwraca 201 + zapisany obiekt)
    @PostMapping
    public ResponseEntity<Person> addPerson(@RequestBody Person person) {
        Person saved = personRepository.save(person);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // DELETE /api/persons/{id}  -> usunięcie osoby
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePerson(@PathVariable Long id) {
        if (!personRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        personRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/{id}")
    public ResponseEntity<Person> updatePerson(@PathVariable Long id, @RequestBody Person updated) {
        return personRepository.findById(id)
                .map(existing -> {
                    existing.setFirstName(updated.getFirstName());
                    existing.setFamilyName(updated.getFamilyName());
                    existing.setAge(updated.getAge());
                    existing.setCity(updated.getCity());
                    existing.setStreet(updated.getStreet());
                    existing.setPostCode(updated.getPostCode());
                    return ResponseEntity.ok(personRepository.save(existing));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }


}
