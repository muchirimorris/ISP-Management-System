from rest_framework import serializers
from .models import Customer
from plans.serializers import PlanSerializer
from users.serializers import UserSerializer

class CustomerSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    active_plan = PlanSerializer(read_only=True)
    active_plan_id = serializers.PrimaryKeyRelatedField(
        queryset=PlanSerializer.Meta.model.objects.all(),
        source='active_plan',
        write_only=True,
        required=False,
        allow_null=True
    )

    class Meta:
        model = Customer
        fields = '__all__'
