import { Document } from 'mongoose';
import { User, UserRole } from './user.schema';
export type PatientDocument = Patient & Document;
export declare enum Gender {
    MALE = "male",
    FEMALE = "female",
    OTHER = "other"
}
export declare class Address {
    street: string;
    city: string;
    state: string;
    zipCode: string;
}
export declare class EmergencyContact {
    name: string;
    phone: string;
    relation: string;
}
export declare class MedicalHistory {
    allergies: string[];
    chronicConditions: string[];
    currentMedications: string[];
}
export declare class Patient extends User {
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
    gender: Gender;
    phone: string;
    address: Address;
    bloodGroup?: string;
    emergencyContact?: EmergencyContact;
    medicalHistory: MedicalHistory;
}
export declare const PatientSchema: import("mongoose").Schema<Patient, import("mongoose").Model<Patient, any, any, any, (Document<unknown, any, Patient, any, import("mongoose").DefaultSchemaOptions> & Patient & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Patient, any, import("mongoose").DefaultSchemaOptions> & Patient & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}), any, Patient>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Patient, Document<unknown, {}, Patient, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    firstName?: import("mongoose").SchemaDefinitionProperty<string, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastName?: import("mongoose").SchemaDefinitionProperty<string, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    dateOfBirth?: import("mongoose").SchemaDefinitionProperty<Date, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    gender?: import("mongoose").SchemaDefinitionProperty<Gender, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<Address, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bloodGroup?: import("mongoose").SchemaDefinitionProperty<string | undefined, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    emergencyContact?: import("mongoose").SchemaDefinitionProperty<EmergencyContact | undefined, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    medicalHistory?: import("mongoose").SchemaDefinitionProperty<MedicalHistory, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    password?: import("mongoose").SchemaDefinitionProperty<string, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    role?: import("mongoose").SchemaDefinitionProperty<UserRole, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Patient, Document<unknown, {}, Patient, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Patient & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Patient>;
