package com.carrental.backend.controller;

import com.carrental.backend.entity.RentalContract;
import com.carrental.backend.service.RentalContractService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/rentals")
public class RentalContractController {

    private final RentalContractService rentalContractService;

    public RentalContractController(RentalContractService rentalContractService) {
        this.rentalContractService = rentalContractService;
    }

    @PostMapping
    public RentalContract createRental(@RequestBody RentalContract rentalContract) {
        return rentalContractService.createRental(rentalContract);
    }
}