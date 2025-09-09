from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from ..models import Watchlist, Bid
from ..serializers import (
    WatchlistSerializer, CreateWatchlistSerializer,
    CreateBidSerializer, BidSerializer
)


class BuyerWatchlistView(generics.ListAPIView):
    serializer_class = WatchlistSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Watchlist.objects.filter(buyer=self.request.user)


class AddToWatchlistView(generics.CreateAPIView):
    serializer_class = CreateWatchlistSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def remove_from_watchlist(request):
    item_id = request.data.get('item')
    try:
        watch = Watchlist.objects.get(buyer=request.user, item_id=item_id)
        watch.delete()
        return Response({'message': 'Item removed from watchlist'})
    except Watchlist.DoesNotExist:
        return Response({'error': 'Item not found in your watchlist'}, status=404)


class PlaceBidView(generics.CreateAPIView):
    serializer_class = CreateBidSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user)


class BuyerBidHistoryView(generics.ListAPIView):
    serializer_class = BidSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Bid.objects.filter(buyer=self.request.user).order_by('-timestamp')


class BuyerWonItemsView(generics.ListAPIView):
    serializer_class = BidSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Bid.objects.filter(buyer=self.request.user, is_winner=True)
