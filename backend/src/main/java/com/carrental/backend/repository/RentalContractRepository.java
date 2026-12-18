package com.carrental.backend.repository;

import com.carrental.backend.entity.RentalContract;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RentalContractRepository
        extends JpaRepository<RentalContract, Integer> {

}