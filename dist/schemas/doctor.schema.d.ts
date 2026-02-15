import { Document } from 'mongoose';
import { User, UserRole } from './user.schema';
export type DoctorDocument = Doctor & Document;
export declare class TimeSlot {
    start: string;
    end: string;
}
export declare class Doctor extends User {
    firstName: string;
    lastName: string;
    specialization: string;
    licenseNumber: string;
    phone: string;
    qualifications: string[];
    experience: number;
    consultationFee: number;
    availableDays: string[];
    availableTimeSlots: TimeSlot;
    approvalStatus: string;
    approvedBy?: string;
    approvalDate?: Date;
    department?: string;
}
export declare const DoctorSchema: import("mongoose").Schema<Doctor, import("mongoose").Model<Doctor, any, any, any, (Document<unknown, any, Doctor, any, import("mongoose").DefaultSchemaOptions> & Doctor & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Doctor, any, import("mongoose").DefaultSchemaOptions> & Doctor & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}), any, Doctor>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Doctor, Document<unknown, {}, Doctor, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    firstName?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastName?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    specialization?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    licenseNumber?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    qualifications?: import("mongoose").SchemaDefinitionProperty<string[], Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    experience?: import("mongoose").SchemaDefinitionProperty<number, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    consultationFee?: import("mongoose").SchemaDefinitionProperty<number, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    availableDays?: import("mongoose").SchemaDefinitionProperty<string[], Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    availableTimeSlots?: import("mongoose").SchemaDefinitionProperty<TimeSlot, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    approvalStatus?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    approvedBy?: import("mongoose").SchemaDefinitionProperty<string | undefined, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    approvalDate?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    department?: import("mongoose").SchemaDefinitionProperty<string | undefined, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    password?: import("mongoose").SchemaDefinitionProperty<string, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    role?: import("mongoose").SchemaDefinitionProperty<UserRole, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Doctor, Document<unknown, {}, Doctor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doctor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Doctor>;
