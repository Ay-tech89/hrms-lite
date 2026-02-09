from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status


def custom_exception_handler(exc, context):
    """Custom exception handler for DRF"""
    response = exception_handler(exc, context)

    if response is None:
        return Response(
            {'error': str(exc)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

    if response.status_code == status.HTTP_400_BAD_REQUEST:
        error_detail = response.data
        if isinstance(error_detail, dict):
            errors = {k: v[0] if isinstance(v, list) else v for k, v in error_detail.items()}
            return Response(
                {'error': 'Validation error', 'details': errors},
                status=status.HTTP_400_BAD_REQUEST
            )

    return response
