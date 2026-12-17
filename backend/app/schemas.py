from pydantic import BaseModel, Field


class ProductOut(BaseModel): #Es la estructura con la que el backend devuelve un producto al frontend.
    id: str
    name: str
    price: float
    image: str
    hover_image: str | None = None
    images: list[str] = []
    category: str
    sizes: list[str]
    description: str | None = None

    class Config:
        from_attributes = True


class OrderItemCreate(BaseModel): #formato de cada producto que el frontend envía cuando quiere crear una compra.
    product_id: str
    size: str
    quantity: int = Field(ge=1)


class OrderCreate(BaseModel): #estructura completa de la request que inicia una compra.
    customer_name: str
    customer_email: str
    customer_phone: str
    address: str
    city: str
    postal_code: str
    country: str
    items: list[OrderItemCreate]


class OrderItemOut(BaseModel): #formato de salida de cada producto perteneciente a un pedido ya registrado.
    id: int
    product_id: str
    product_name: str
    size: str
    quantity: int
    price: float

    class Config:
        from_attributes = True


class OrderOut(BaseModel): #formato con el que el backend devuelve un pedido completo y sus líneas.
    id: int
    customer_name: str
    customer_email: str
    total: float
    status: str
    items: list[OrderItemOut]

    class Config:
        from_attributes = True