import { prisma } from "../prisma";

interface UpdateCustomerProps {
  id: string;
  name?: string;
  email?: string;
}

class UpdateCustomerService {
  async execute({ id, name, email }: UpdateCustomerProps) {
    if (!id) {
      throw new Error("ID is required");
    }

    try {
      const updatedCustomer = await prisma.customer.update({
        where: { id },
        data: { name, email },
      });

      return updatedCustomer;
    } catch (err) {
      throw new Error("Customer not found");
    }
  }
}

export { UpdateCustomerService };
