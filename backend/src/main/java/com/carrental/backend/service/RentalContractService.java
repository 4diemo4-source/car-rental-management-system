package com.carrental.backend.service;

import com.carrental.backend.entity.RentalContract;
import com.carrental.backend.repository.RentalContractRepository;
import org.springframework.stereotype.Service;

@Service
public class RentalContractService {

    private final RentalContractRepository rentalContractRepository;

    public RentalContractService(RentalContractRepository rentalContractRepository) {
        this.rentalContractRepository = rentalContractRepository;
    }

    public RentalContract createRental(RentalContract rentalContract) {
        return rentalContractRepository.save(rentalContract);
    }
}