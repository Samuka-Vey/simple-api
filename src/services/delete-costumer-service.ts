import { prisma } from "../prisma";
interface DeleteCustomerProps {
  id: string;
}
class DeleteCustomerService {
  async execute({ id }: DeleteCustomerProps) {
    if (!id) {
      throw new Error("Customer ID is required");
    }

    const findCustomer = await prisma.customer.findFirst({
      where: {
        id: id,
      },
    });

    if (!findCustomer) {
      throw new Error("Customer not found");
    }

    await prisma.customer.delete({
      where: {
        id: findCustomer.id,
      },
    });

    return { message: "Customer deleted successfully" };
  }
}

export { DeleteCustomerService };
