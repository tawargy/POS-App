export declare class PasswordHashService {
    private readonly saltRounds;
    getSaltRounds(): number;
    hashPassword(password: string): Promise<string | Error>;
    comparePasswords(password: string, hashedPassword: string): Promise<boolean>;
}
